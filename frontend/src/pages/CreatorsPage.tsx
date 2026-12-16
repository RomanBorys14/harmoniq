import { useCallback, useEffect, useRef } from "react";
import { SectionTitle } from "../components/ui/SectionTitle";
import { CreatorCard } from "../components/ui/CreatorCard";
import { usePageList } from "@/hooks/usePageList";
import { LoadMoreBtn } from "@/components/ui/LoadMoreBtn";
import { EmptyStateCard } from "@/components/ui/EmptyStateCard";
import { mapApiCreatorPageToCardPage } from "@/view-models/content";
import { apiClient, type Page, type PublicUser } from "@/api";

const PER_PAGE = 20;

export const CreatorsPage = () => {
  const listRef = useRef<HTMLUListElement | null>(null);
  const nextPortionStartRef = useRef<number | null>(null);

  const fetchPage = useCallback((page: number, signal: AbortSignal) => {
    return apiClient
      .get<Page<PublicUser>>(`/users?page=${page}&perPage=${PER_PAGE}`, {
        signal,
      })
      .then(mapApiCreatorPageToCardPage);
  }, []);

  const {
    items,
    totalItems,
    hasNextPage,
    isInitialLoading,
    isLoadingMore,
    errorMessage,
    loadNextPage,
    retryFailedPage,
  } = usePageList({
    queryKey: "creators:all",
    fetchPage,
  });

  useEffect(() => {
    if (isLoadingMore) {
      return;
    }

    const startIndex = nextPortionStartRef.current;
    if (startIndex === null || items.length <= startIndex) {
      return;
    }

    const target = listRef.current?.querySelector<HTMLElement>(
      `[data-creator-index="${startIndex}"]`,
    );

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    nextPortionStartRef.current = null;
  }, [isLoadingMore, items.length]);

  const handleLoadMore = () => {
    if (!hasNextPage || isLoadingMore) {
      return;
    }

    nextPortionStartRef.current = items.length;
    loadNextPage();
  };

  const showEmptyState =
    !isInitialLoading &&
    !errorMessage &&
    items.length === 0 &&
    totalItems === 0;

  return (
    <div>
      <SectionTitle title="Authors" subtitle={`${totalItems} creators`} />

      {isInitialLoading ? (
        <p className="text-sm text-[hsl(var(--muted-foreground))]">Loading…</p>
      ) : showEmptyState ? (
        <div className="w-full max-w-[560px]">
          <EmptyStateCard
            title="Nothing found."
            description="No authors yet."
            actionLabel="Go to articles"
            actionTo="/articles"
          />
        </div>
      ) : (
        <ul
          ref={listRef}
          className="grid grid-cols-2 gap-x-4 gap-y-6 min-[768px]:gap-x-6 min-[768px]:gap-y-8 min-[1440px]:grid-cols-4 min-[1440px]:gap-x-8 min-[1440px]:gap-y-10"
        >
          {items.map((creator, index) => (
            <li
              key={creator._id}
              data-creator-index={index}
              className="flex justify-center"
            >
              <CreatorCard creator={creator} />
            </li>
          ))}
        </ul>
      )}

      {errorMessage ? (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3 min-[1440px]:justify-start">
          <p className="text-sm font-medium text-[hsl(var(--destructive))]">
            {errorMessage}
          </p>
          <button
            type="button"
            onClick={retryFailedPage}
            className="inline-flex h-9 items-center justify-center rounded-full border border-[#8ea59d] px-4 text-sm font-semibold text-[#1f3533]"
          >
            Retry
          </button>
        </div>
      ) : null}

      <LoadMoreBtn
        visible={hasNextPage && !showEmptyState}
        isPending={isLoadingMore}
        onClick={handleLoadMore}
        label="Load more"
      />
    </div>
  );
};
