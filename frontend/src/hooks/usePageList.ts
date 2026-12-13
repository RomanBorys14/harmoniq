import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { isApiHttpError, isRequestAborted, type Page } from "@/api";

type ItemWithId = { _id: string };

type FetchPageHandler<T extends ItemWithId> = (
  page: number,
  signal: AbortSignal,
) => Promise<Page<T>>;

type UsePageListOptions<T extends ItemWithId> = {
  queryKey: string;
  fetchPage: FetchPageHandler<T>;
};

type LoadMode = "replace" | "append";

type UsePageListResult<T extends ItemWithId> = {
  items: T[];
  pageInfo: Page<T> | null;
  totalItems: number;
  hasNextPage: boolean;
  isInitialLoading: boolean;
  isLoadingMore: boolean;
  errorMessage: string;
  loadNextPage: () => void;
  retryFailedPage: () => void;
};

const mergeUniqueById = <T extends ItemWithId>(
  current: T[],
  next: T[],
): T[] => {
  if (next.length === 0) {
    return current;
  }

  const seen = new Set(current.map((item) => item._id));
  const dedupedNext = next.filter((item) => !seen.has(item._id));

  return [...current, ...dedupedNext];
};

export const usePageList = <T extends ItemWithId>({
  queryKey,
  fetchPage,
}: UsePageListOptions<T>): UsePageListResult<T> => {
  const [items, setItems] = useState<T[]>([]);
  const [pageInfo, setPageInfo] = useState<Page<T> | null>(null);
  const [pendingPage, setPendingPage] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const requestIdRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const activeKeyRef = useRef(queryKey);
  const failedPageRef = useRef<number | null>(null);

  const runLoad = useCallback(
    async (page: number, mode: LoadMode) => {
      const nextRequestId = requestIdRef.current + 1;
      requestIdRef.current = nextRequestId;

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setPendingPage(page);
      setErrorMessage("");

      try {
        const response = await fetchPage(page, controller.signal);

        if (
          requestIdRef.current !== nextRequestId ||
          activeKeyRef.current !== queryKey
        ) {
          return;
        }

        failedPageRef.current = null;
        setPageInfo(response);
        setItems((current) =>
          mode === "replace"
            ? mergeUniqueById([], response.data)
            : mergeUniqueById(current, response.data),
        );
      } catch (error) {
        if (
          isRequestAborted(error) ||
          requestIdRef.current !== nextRequestId ||
          activeKeyRef.current !== queryKey
        ) {
          return;
        }

        failedPageRef.current = page;
        setErrorMessage(
          isApiHttpError(error)
            ? error.message
            : "Unable to load data. Please retry.",
        );
      } finally {
        if (requestIdRef.current === nextRequestId) {
          setPendingPage(null);
        }
      }
    },
    [fetchPage, queryKey],
  );

  useEffect(() => {
    activeKeyRef.current = queryKey;
    failedPageRef.current = null;
    setItems([]);
    setPageInfo(null);
    setPendingPage(null);
    setErrorMessage("");

    void runLoad(1, "replace");

    return () => {
      abortRef.current?.abort();
    };
  }, [queryKey, runLoad]);

  const loadNextPage = useCallback(() => {
    if (!pageInfo?.hasNextPage || pendingPage !== null) {
      return;
    }

    void runLoad(pageInfo.page + 1, "append");
  }, [pageInfo, pendingPage, runLoad]);

  const retryFailedPage = useCallback(() => {
    if (pendingPage !== null) {
      return;
    }

    const failedPage = failedPageRef.current ?? 1;
    const mode: LoadMode = failedPage === 1 ? "replace" : "append";
    void runLoad(failedPage, mode);
  }, [pendingPage, runLoad]);

  const result = useMemo(
    () => ({
      items,
      pageInfo,
      totalItems: pageInfo?.totalItems ?? items.length,
      hasNextPage: pageInfo?.hasNextPage ?? false,
      isInitialLoading: pendingPage === 1 && items.length === 0,
      isLoadingMore: pendingPage !== null && pendingPage > 1,
      errorMessage,
      loadNextPage,
      retryFailedPage,
    }),
    [errorMessage, items, loadNextPage, pageInfo, pendingPage, retryFailedPage],
  );

  return result;
};
