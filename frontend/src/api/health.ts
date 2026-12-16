import { apiClient } from "./client";
import type { HealthResponse } from "./models";

export const getHealth = (signal?: AbortSignal): Promise<HealthResponse> => {
  return apiClient.get<HealthResponse>("/api/health", { signal });
};
