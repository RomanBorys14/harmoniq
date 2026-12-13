import type { ApiErrorPayload, ApiFieldError } from "./models";

declare const __HARMONIQ_API_URL__: string | undefined;

const JSON_CONTENT_TYPE = "application/json";

export class ApiConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiConfigError";
  }
}

export class ApiHttpError extends Error {
  public readonly status: number;

  public readonly errors?: ApiFieldError[];

  constructor(status: number, message: string, errors?: ApiFieldError[]) {
    super(message);
    this.name = "ApiHttpError";
    this.status = status;
    this.errors = errors;
  }
}

export class ApiResponseError extends Error {
  public readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiResponseError";
    this.status = status;
  }
}

export interface ApiRequestOptions
  extends Omit<RequestInit, "method" | "body" | "signal" | "credentials"> {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  signal?: AbortSignal;
  expectJson?: boolean;
}

type RuntimeEnvLike = {
  VITE_API_URL?: string;
};

const readViteApiUrl = (): string | undefined => {
  if (typeof __HARMONIQ_API_URL__ === "string") {
    return __HARMONIQ_API_URL__.trim() || undefined;
  }

  return undefined;
};

const getRuntimeApiUrl = (): string | undefined => {
  const appEnv = (globalThis as { __APP_ENV__?: RuntimeEnvLike }).__APP_ENV__;
  if (typeof appEnv?.VITE_API_URL === "string") {
    const appEnvApiUrl = appEnv.VITE_API_URL.trim();
    if (appEnvApiUrl) {
      return appEnvApiUrl;
    }
  }

  const viteApiUrl = readViteApiUrl();
  if (typeof viteApiUrl === "string") {
    return viteApiUrl;
  }

  const processEnv = (
    globalThis as { process?: { env?: Record<string, string | undefined> } }
  ).process?.env;

  if (typeof processEnv?.VITE_API_URL === "string") {
    const processEnvApiUrl = processEnv.VITE_API_URL.trim();
    if (processEnvApiUrl) {
      return processEnvApiUrl;
    }
  }

  if (
    typeof window !== "undefined" &&
    typeof window.location?.origin === "string"
  ) {
    return window.location.origin;
  }

  return undefined;
};

const readApiBaseUrl = (): string => {
  const rawValue = getRuntimeApiUrl();

  if (!rawValue || !rawValue.trim()) {
    if (
      typeof window !== "undefined" &&
      typeof window.location?.origin === "string"
    ) {
      return window.location.origin;
    }

    throw new ApiConfigError(
      "Unable to resolve API base URL from runtime config, Vite env, or window origin.",
    );
  }

  const normalized = rawValue
    .trim()
    .replace(/\/+$/u, "")
    .replace(/\/api$/iu, "");

  if (!/^https?:\/\//u.test(normalized)) {
    throw new ApiConfigError(
      "VITE_API_URL must start with http:// or https://",
    );
  }

  return normalized;
};

const normalizeApiPath = (path: string): string => {
  const compact = `/${path}`.replace(/\/{2,}/gu, "/");
  const collapsed = compact.replace(/^\/api(?:\/api)+/u, "/api");

  if (collapsed === "/api" || collapsed.startsWith("/api/")) {
    return collapsed;
  }

  return `/api${collapsed}`;
};

const ensureSingleApiSegment = (pathname: string): void => {
  const apiMatches = pathname.match(/\/api(?=\/|$)/gu) ?? [];
  if (apiMatches.length !== 1) {
    throw new ApiConfigError("Request URL must contain /api exactly once.");
  }
};

const toHeaders = (headers?: HeadersInit): Headers =>
  new Headers(headers ?? {});

const isJsonLike = (
  value: unknown,
): value is Record<string, unknown> | unknown[] => {
  return (
    typeof value === "object" &&
    value !== null &&
    !(value instanceof FormData) &&
    !(value instanceof URLSearchParams) &&
    !(value instanceof Blob) &&
    !(value instanceof ArrayBuffer)
  );
};

const buildUrl = (path: string): string => {
  const baseUrl = readApiBaseUrl();
  const normalizedPath = normalizeApiPath(path);
  const url = new URL(normalizedPath, `${baseUrl}/`);

  ensureSingleApiSegment(url.pathname);

  return url.toString();
};

const parseJsonFromText = (rawText: string): unknown | null => {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return null;
  }

  try {
    return JSON.parse(trimmed) as unknown;
  } catch {
    return null;
  }
};

const parseSuccessResponseBody = async (
  response: Response,
  expectJson: boolean,
): Promise<unknown> => {
  if (response.status === 204) {
    return undefined;
  }

  const contentType = (
    response.headers.get("content-type") ?? ""
  ).toLowerCase();

  if (!expectJson) {
    if (contentType.includes(JSON_CONTENT_TYPE)) {
      const text = await response.text();
      const parsed = parseJsonFromText(text);
      return parsed ?? undefined;
    }

    const text = await response.text();
    return text || undefined;
  }

  if (contentType.includes("text/html")) {
    throw new ApiResponseError(
      response.status,
      "Invalid response format from server.",
    );
  }

  const text = await response.text();
  const parsed = parseJsonFromText(text);

  if (parsed === null) {
    throw new ApiResponseError(
      response.status,
      "Invalid response format from server.",
    );
  }

  return parsed;
};

const parseErrorResponseBody = async (response: Response): Promise<unknown> => {
  if (response.status === 204) {
    return undefined;
  }

  const contentType = (
    response.headers.get("content-type") ?? ""
  ).toLowerCase();

  if (contentType.includes("text/html")) {
    return undefined;
  }

  if (contentType.includes(JSON_CONTENT_TYPE)) {
    const text = await response.text();
    const parsed = parseJsonFromText(text);
    return parsed ?? undefined;
  }

  const text = await response.text();
  return text.trim() ? text : undefined;
};

const parseErrorPayload = (
  payload: unknown,
  status: number,
): ApiErrorPayload => {
  if (typeof payload === "object" && payload !== null) {
    const maybePayload = payload as Partial<ApiErrorPayload>;
    const message =
      typeof maybePayload.message === "string" && maybePayload.message.trim()
        ? maybePayload.message
        : `Request failed with status ${status}`;

    const errors = Array.isArray(maybePayload.errors)
      ? maybePayload.errors.filter(
          (item): item is ApiFieldError =>
            typeof item === "object" &&
            item !== null &&
            typeof (item as ApiFieldError).field === "string" &&
            typeof (item as ApiFieldError).message === "string",
        )
      : undefined;

    return { message, errors };
  }

  if (typeof payload === "string" && payload.trim()) {
    return { message: payload };
  }

  return { message: `Request failed with status ${status}` };
};

const prepareBody = (body: unknown, headers: Headers): BodyInit | undefined => {
  if (body === undefined || body === null) {
    return undefined;
  }

  if (body instanceof FormData) {
    headers.delete("Content-Type");
    return body;
  }

  if (
    typeof body === "string" ||
    body instanceof URLSearchParams ||
    body instanceof Blob ||
    body instanceof ArrayBuffer
  ) {
    return body;
  }

  if (isJsonLike(body)) {
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", JSON_CONTENT_TYPE);
    }

    return JSON.stringify(body);
  }

  return undefined;
};

export const mapApiFieldErrors = (
  errors?: ApiFieldError[],
): Record<string, string> => {
  if (!errors?.length) {
    return {};
  }

  return errors.reduce<Record<string, string>>((acc, item) => {
    if (!acc[item.field]) {
      acc[item.field] = item.message;
    }
    return acc;
  }, {});
};

export const isRequestAborted = (value: unknown): boolean => {
  if (!value) {
    return false;
  }

  if (value instanceof DOMException && value.name === "AbortError") {
    return true;
  }

  if (value instanceof Error && value.name === "AbortError") {
    return true;
  }

  return false;
};

export const apiRequest = async <T,>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> => {
  const headers = toHeaders(options.headers);
  const body = prepareBody(options.body, headers);
  const response = await fetch(buildUrl(path), {
    ...options,
    method: options.method ?? "GET",
    body,
    headers,
    credentials: "include",
    signal: options.signal,
  });

  const payload = response.ok
    ? await parseSuccessResponseBody(response, options.expectJson ?? true)
    : await parseErrorResponseBody(response);

  if (!response.ok) {
    const parsedError = parseErrorPayload(payload, response.status);
    throw new ApiHttpError(
      response.status,
      parsedError.message,
      parsedError.errors,
    );
  }

  return payload as T;
};

export const apiClient = {
  request: apiRequest,
  get: <T,>(
    path: string,
    options: Omit<ApiRequestOptions, "method" | "body"> = {},
  ) => {
    return apiRequest<T>(path, { ...options, method: "GET" });
  },
  post: <T,>(
    path: string,
    body?: unknown,
    options: Omit<ApiRequestOptions, "method" | "body"> = {},
  ) => {
    return apiRequest<T>(path, { ...options, method: "POST", body });
  },
  put: <T,>(
    path: string,
    body?: unknown,
    options: Omit<ApiRequestOptions, "method" | "body"> = {},
  ) => {
    return apiRequest<T>(path, { ...options, method: "PUT", body });
  },
  patch: <T,>(
    path: string,
    body?: unknown,
    options: Omit<ApiRequestOptions, "method" | "body"> = {},
  ) => {
    return apiRequest<T>(path, { ...options, method: "PATCH", body });
  },
  delete: <T,>(
    path: string,
    options: Omit<ApiRequestOptions, "method" | "body"> = {},
  ) => {
    return apiRequest<T>(path, { ...options, method: "DELETE" });
  },
};

export const isApiHttpError = (value: unknown): value is ApiHttpError =>
  value instanceof ApiHttpError;
export const isApiConfigError = (value: unknown): value is ApiConfigError =>
  value instanceof ApiConfigError;
export const isApiResponseError = (value: unknown): value is ApiResponseError =>
  value instanceof ApiResponseError;
