import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { isApiHttpError, isRequestAborted } from "@/api/client";

export type ToastType = "success" | "error";

export type ToastMessage = {
  id: string;
  type: ToastType;
  message: string;
};

type AsyncTrackOptions = {
  successMessage?: string;
  errorMessage?: string;
};

type AsyncUiContextValue = {
  pendingCount: number;
  toasts: ToastMessage[];
  pushToast: (type: ToastType, message: string) => string | null;
  dismissToast: (id: string) => void;
  trackPromise: <T>(
    promise: Promise<T>,
    options?: AsyncTrackOptions,
  ) => Promise<T>;
};

const AsyncUiContext = createContext<AsyncUiContextValue | null>(null);

type AsyncUiProviderProps = {
  children: ReactNode;
};

export const AsyncUiProvider = ({ children }: AsyncUiProviderProps) => {
  const [pendingCount, setPendingCount] = useState(0);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const toastKeysRef = useRef(new Set<string>());

  const pushToast = useCallback((type: ToastType, message: string) => {
    const trimmed = message.trim();
    if (!trimmed) {
      return null;
    }

    const key = `${type}:${trimmed}`;
    if (toastKeysRef.current.has(key)) {
      return null;
    }

    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    toastKeysRef.current.add(key);
    setToasts((current) => [...current, { id, type, message: trimmed }]);
    return id;
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((current) => {
      const target = current.find((item) => item.id === id);
      if (target) {
        toastKeysRef.current.delete(`${target.type}:${target.message}`);
      }
      return current.filter((item) => item.id !== id);
    });
  }, []);

  const startOperation = useCallback(() => {
    setPendingCount((value) => value + 1);
  }, []);

  const finishOperation = useCallback(() => {
    setPendingCount((value) => Math.max(0, value - 1));
  }, []);

  const trackPromise = useCallback(
    async function <T>(promise: Promise<T>, options: AsyncTrackOptions = {}) {
      startOperation();
      try {
        const result = await promise;
        if (options.successMessage) {
          pushToast("success", options.successMessage);
        }
        return result;
      } catch (error) {
        if (!isRequestAborted(error)) {
          const message =
            options.errorMessage ??
            (isApiHttpError(error)
              ? error.message
              : "Something went wrong. Please try again.");
          pushToast("error", message);
        }
        throw error;
      } finally {
        finishOperation();
      }
    },
    [finishOperation, pushToast, startOperation],
  );

  const value = useMemo(
    () => ({
      pendingCount,
      toasts,
      pushToast,
      dismissToast,
      trackPromise,
    }),
    [dismissToast, pendingCount, pushToast, toasts, trackPromise],
  );

  return (
    <AsyncUiContext.Provider value={value}>{children}</AsyncUiContext.Provider>
  );
};

export const useAsyncUi = () => {
  const context = useContext(AsyncUiContext);
  if (!context) {
    throw new Error("useAsyncUi must be used inside AsyncUiProvider");
  }

  return context;
};

export const useAsyncAction = () => {
  const { trackPromise } = useAsyncUi();
  const [isPending, setIsPending] = useState(false);

  const run = useCallback(
    async function <T>(factory: () => Promise<T>, options?: AsyncTrackOptions) {
      setIsPending(true);
      try {
        return await trackPromise(factory(), options);
      } finally {
        setIsPending(false);
      }
    },
    [trackPromise],
  );

  return { isPending, run };
};
