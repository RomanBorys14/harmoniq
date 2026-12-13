import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EmptyStateCard } from "../components/ui/EmptyStateCard";
import { ArticlesList } from "@/components/ui/ArticlesList";
import { LoadMoreBtn } from "@/components/ui/LoadMoreBtn";
import { CreatorCard } from "@/components/ui/CreatorCard";
import { usePageList } from "@/hooks/usePageList";
import { useAuth } from "@/state/auth";
import { registerSessionReset } from "@/state/session-cleanup";
import {
  mapApiArticlePageToCardPage,
  mapApiCreatorPageToCardPage,
  type ArticleCardModel,
  type CreatorCardModel,
} from "@/view-models/content";
import { apiClient, type Article, type Page, type PublicUser } from "@/api";

type ProfileTab = "my" | "saved" | "subscriptions";

const ARTICLES_PER_PAGE = 12;
const SUBSCRIPTIONS_PER_PAGE = 20;

const emptyPage = <T extends { _id: string }>(
  page: number,
  perPage: number,
): Page<T> => {
  return {
    data: [],
    page,
    perPage,
    totalItems: 0,
    totalPages: 1,
    hasNextPage: false,
  };
};

const getUserInitial = (name: string): string =>
  name.trim().slice(0, 1).toUpperCase();

export const MyProfilePage = () => {
  const [activeTab, setActiveTab] = useState<ProfileTab>("my");
  const { user, status, runProtected } = useAuth();
  const userId = user?._id ?? "";
  const userName = user?.name ?? "";
  const articlesCount =
    typeof user?.articlesCount === "number" ? user.articlesCount : 0;

  const myListRef = useRef<HTMLUListElement | null>(null);
  const myNextPortionStartRef = useRef<number | null>(null);
  const savedListRef = useRef<HTMLUListElement | null>(null);
  const savedNextPortionStartRef = useRef<number | null>(null);
  const subscriptionsListRef = useRef<HTMLUListElement | null>(null);
  const subscriptionsNextPortionStartRef = useRef<number | null>(null);

  const savedArticlesKey = useMemo(() => {
    if (!user?.savedArticles?.length) {
      return "none";
    }
    return [...user.savedArticles].sort().join("|");
  }, [user?.savedArticles]);

  const subscriptionsKey = useMemo(() => {
    if (!user?.subscriptions?.length) {
      return "none";
    }
    return [...user.subscriptions].sort().join("|");
  }, [user?.subscriptions]);

  const fetchMyArticles = useCallback(
    (page: number, signal: AbortSignal): Promise<Page<ArticleCardModel>> => {
      if (!userId) {
        return Promise.resolve(
          emptyPage<ArticleCardModel>(page, ARTICLES_PER_PAGE),
        );
      }

      return apiClient
        .get<Page<Article>>(
          `/users/${userId}/articles?page=${page}&perPage=${ARTICLES_PER_PAGE}`,
          {
            signal,
          },
        )
        .then(mapApiArticlePageToCardPage);
    },
    [userId],
  );

  const fetchSavedArticles = useCallback(
    (page: number, signal: AbortSignal): Promise<Page<ArticleCardModel>> => {
      if (!userId) {
        return Promise.resolve(
          emptyPage<ArticleCardModel>(page, ARTICLES_PER_PAGE),
        );
      }

      return runProtected(() =>
        apiClient.get<Page<Article>>(
          `/users/me/saved?page=${page}&perPage=${ARTICLES_PER_PAGE}`,
          {
            signal,
          },
        ),
      ).then(mapApiArticlePageToCardPage);
    },
    [runProtected, userId],
  );

  const fetchSubscriptions = useCallback(
    (page: number, signal: AbortSignal): Promise<Page<CreatorCardModel>> => {
      if (!userId || activeTab !== "subscriptions") {
        return Promise.resolve(
          emptyPage<CreatorCardModel>(page, SUBSCRIPTIONS_PER_PAGE),
        );
      }

      return runProtected(() =>
        apiClient.get<Page<PublicUser>>(
          `/users/me/subscriptions?page=${page}&perPage=${SUBSCRIPTIONS_PER_PAGE}`,
          {
            signal,
          },
        ),
      ).then(mapApiCreatorPageToCardPage);
    },
    [activeTab, runProtected, userId],
  );

  const {
    items: myItems,
    totalItems: myTotalItems,
    hasNextPage: myHasNextPage,
    isInitialLoading: myIsInitialLoading,
    isLoadingMore: myIsLoadingMore,
    errorMessage: myErrorMessage,
    loadNextPage: loadNextMyPage,
    retryFailedPage: retryMyFailedPage,
  } = usePageList<ArticleCardModel>({
    queryKey: `my-profile-articles:${userId || "idle"}`,
    fetchPage: fetchMyArticles,
  });

  const {
    items: savedItems,
    totalItems: savedTotalItems,
    hasNextPage: savedHasNextPage,
    isInitialLoading: savedIsInitialLoading,
    isLoadingMore: savedIsLoadingMore,
    errorMessage: savedErrorMessage,
    loadNextPage: loadNextSavedPage,
    retryFailedPage: retrySavedFailedPage,
  } = usePageList<ArticleCardModel>({
    queryKey: `my-profile-saved:${userId || "idle"}:${savedArticlesKey}`,
    fetchPage: fetchSavedArticles,
  });

  const {
    items: subscriptionsItems,
    totalItems: subscriptionsTotalItems,
    hasNextPage: subscriptionsHasNextPage,
    isInitialLoading: subscriptionsIsInitialLoading,
    isLoadingMore: subscriptionsIsLoadingMore,
    errorMessage: subscriptionsErrorMessage,
    loadNextPage: loadNextSubscriptionsPage,
    retryFailedPage: retrySubscriptionsFailedPage,
  } = usePageList<CreatorCardModel>({
    queryKey: `my-profile-subscriptions:${userId || "idle"}:${subscriptionsKey}:${activeTab === "subscriptions" ? "open" : "closed"}`,
    fetchPage: fetchSubscriptions,
  });

  useEffect(() => {
    const unregisterReset = registerSessionReset(() => {
      setActiveTab("my");
      myNextPortionStartRef.current = null;
      savedNextPortionStartRef.current = null;
      subscriptionsNextPortionStartRef.current = null;
    });

    return () => {
      unregisterReset();
    };
  }, []);

  useEffect(() => {
    myNextPortionStartRef.current = null;
    savedNextPortionStartRef.current = null;
    subscriptionsNextPortionStartRef.current = null;
  }, [userId]);

  useEffect(() => {
    if (myIsLoadingMore) {
      return;
    }

    const startIndex = myNextPortionStartRef.current;
    if (startIndex === null || myItems.length <= startIndex) {
      return;
    }

    const target = myListRef.current?.querySelector<HTMLElement>(
      `[data-article-index="${startIndex}"]`,
    );

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    myNextPortionStartRef.current = null;
  }, [myIsLoadingMore, myItems.length]);

  useEffect(() => {
    if (savedIsLoadingMore) {
      return;
    }

    const startIndex = savedNextPortionStartRef.current;
    if (startIndex === null || savedItems.length <= startIndex) {
      return;
    }

    const target = savedListRef.current?.querySelector<HTMLElement>(
      `[data-article-index="${startIndex}"]`,
    );

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    savedNextPortionStartRef.current = null;
  }, [savedIsLoadingMore, savedItems.length]);

  useEffect(() => {
    if (subscriptionsIsLoadingMore) {
      return;
    }

    const startIndex = subscriptionsNextPortionStartRef.current;
    if (startIndex === null || subscriptionsItems.length <= startIndex) {
      return;
    }

    const target = subscriptionsListRef.current?.querySelector<HTMLElement>(
      `[data-creator-index="${startIndex}"]`,
    );

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    subscriptionsNextPortionStartRef.current = null;
  }, [subscriptionsIsLoadingMore, subscriptionsItems.length]);

  const handleLoadMoreMy = () => {
    if (!myHasNextPage || myIsLoadingMore) {
      return;
    }

    myNextPortionStartRef.current = myItems.length;
    loadNextMyPage();
  };

  const handleLoadMoreSaved = () => {
    if (!savedHasNextPage || savedIsLoadingMore) {
      return;
    }

    savedNextPortionStartRef.current = savedItems.length;
    loadNextSavedPage();
  };

  const handleLoadMoreSubscriptions = () => {
    if (!subscriptionsHasNextPage || subscriptionsIsLoadingMore) {
      return;
    }

    subscriptionsNextPortionStartRef.current = subscriptionsItems.length;
    loadNextSubscriptionsPage();
  };

  const showMyArticlesEmptyState =
    !myIsInitialLoading &&
    !myErrorMessage &&
    myItems.length === 0 &&
    myTotalItems === 0;

  const showSavedArticlesEmptyState =
    !savedIsInitialLoading &&
    !savedErrorMessage &&
    savedItems.length === 0 &&
    savedTotalItems === 0;

  const showSubscriptionsEmptyState =
    activeTab === "subscriptions" &&
    !subscriptionsIsInitialLoading &&
    !subscriptionsErrorMessage &&
    subscriptionsItems.length === 0 &&
    subscriptionsTotalItems === 0;

  if (status === "checking" || !user) {
    return (
      <section>
        <p className="text-sm text-[hsl(var(--muted-foreground))]">Loading…</p>
      </section>
    );
  }

  return (
    <section>
      <h1 className="mb-5 text-[40px] font-extrabold leading-none text-[#111111] min-[768px]:mb-6 min-[768px]:text-[54px] min-[1440px]:mb-8 min-[1440px]:text-[64px]">
        My Profile
      </h1>

      <div className="mb-5 flex items-center gap-3 min-[768px]:mb-6 min-[768px]:gap-4 min-[1440px]:mb-7 min-[1440px]:gap-5">
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={userName}
            className="h-[72px] w-[72px] rounded-full object-cover min-[768px]:h-[88px] min-[768px]:w-[88px] min-[1440px]:h-[120px] min-[1440px]:w-[120px]"
          />
        ) : (
          <div className="inline-flex h-[72px] w-[72px] items-center justify-center rounded-full border border-[hsl(var(--border))] bg-white text-2xl font-extrabold text-[#1f3533] min-[768px]:h-[88px] min-[768px]:w-[88px] min-[768px]:text-3xl min-[1440px]:h-[120px] min-[1440px]:w-[120px] min-[1440px]:text-4xl">
            {getUserInitial(userName || "U")}
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate text-[34px] font-extrabold leading-none text-[#111111] min-[768px]:text-[44px] min-[1440px]:text-[54px]">
            {userName}
          </p>
          <p className="mt-1 text-[20px] font-bold leading-none text-[#111111] min-[768px]:text-[26px] min-[1440px]:text-[40px]">
            {articlesCount} articles
          </p>
        </div>
      </div>

      <div
        className="mb-6 flex w-full flex-wrap gap-x-4 gap-y-2 border-b border-[hsl(var(--border))] min-[768px]:gap-x-8"
        role="tablist"
        aria-label="Profile content tabs"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "my"}
          aria-controls="profile-tabpanel-my"
          id="profile-tab-my"
          onClick={() => setActiveTab("my")}
          className={`whitespace-nowrap pb-2 text-sm font-bold min-[375px]:text-base min-[768px]:text-xl min-[1440px]:text-2xl ${
            activeTab === "my"
              ? "border-b-2 border-[hsl(var(--primary))] text-[hsl(var(--foreground))]"
              : "text-[hsl(var(--muted-foreground))]"
          }`}
        >
          My Articles
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "saved"}
          aria-controls="profile-tabpanel-saved"
          id="profile-tab-saved"
          onClick={() => setActiveTab("saved")}
          className={`whitespace-nowrap pb-2 text-sm font-bold min-[375px]:text-base min-[768px]:text-xl min-[1440px]:text-2xl ${
            activeTab === "saved"
              ? "border-b-2 border-[hsl(var(--primary))] text-[hsl(var(--foreground))]"
              : "text-[hsl(var(--muted-foreground))]"
          }`}
        >
          Saved Articles
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "subscriptions"}
          aria-controls="profile-tabpanel-subscriptions"
          id="profile-tab-subscriptions"
          onClick={() => setActiveTab("subscriptions")}
          className={`whitespace-nowrap pb-2 text-sm font-bold min-[375px]:text-base min-[768px]:text-xl min-[1440px]:text-2xl ${
            activeTab === "subscriptions"
              ? "border-b-2 border-[hsl(var(--primary))] text-[hsl(var(--foreground))]"
              : "text-[hsl(var(--muted-foreground))]"
          }`}
        >
          Subscriptions
        </button>
      </div>

      {activeTab === "my" ? (
        <div
          role="tabpanel"
          id="profile-tabpanel-my"
          aria-labelledby="profile-tab-my"
        >
          {myIsInitialLoading ? (
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              Loading…
            </p>
          ) : showMyArticlesEmptyState ? (
            <div className="w-full max-w-[560px]">
              <EmptyStateCard
                title="Nothing found."
                description="Write your first article"
                actionLabel="Create an article"
                actionTo="/create"
              />
            </div>
          ) : (
            <ArticlesList items={myItems} listRef={myListRef} />
          )}

          {myErrorMessage ? (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 min-[1440px]:justify-start">
              <p className="text-sm font-medium text-[hsl(var(--destructive))]">
                {myErrorMessage}
              </p>
              <button
                type="button"
                onClick={retryMyFailedPage}
                className="inline-flex h-9 items-center justify-center rounded-full border border-[#8ea59d] px-4 text-sm font-semibold text-[#1f3533]"
              >
                Retry
              </button>
            </div>
          ) : null}

          <LoadMoreBtn
            visible={myHasNextPage && !showMyArticlesEmptyState}
            isPending={myIsLoadingMore}
            onClick={handleLoadMoreMy}
            label="Load more"
          />
        </div>
      ) : activeTab === "saved" ? (
        <div
          role="tabpanel"
          id="profile-tabpanel-saved"
          aria-labelledby="profile-tab-saved"
        >
          {savedIsInitialLoading ? (
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              Loading…
            </p>
          ) : showSavedArticlesEmptyState ? (
            <div className="w-full max-w-[560px]">
              <EmptyStateCard
                title="Nothing found."
                description="Save your first article"
                actionLabel="Go to articles"
                actionTo="/articles"
              />
            </div>
          ) : (
            <ArticlesList items={savedItems} listRef={savedListRef} />
          )}

          {savedErrorMessage ? (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 min-[1440px]:justify-start">
              <p className="text-sm font-medium text-[hsl(var(--destructive))]">
                {savedErrorMessage}
              </p>
              <button
                type="button"
                onClick={retrySavedFailedPage}
                className="inline-flex h-9 items-center justify-center rounded-full border border-[#8ea59d] px-4 text-sm font-semibold text-[#1f3533]"
              >
                Retry
              </button>
            </div>
          ) : null}

          <LoadMoreBtn
            visible={savedHasNextPage && !showSavedArticlesEmptyState}
            isPending={savedIsLoadingMore}
            onClick={handleLoadMoreSaved}
            label="Load more"
          />
        </div>
      ) : (
        <div
          role="tabpanel"
          id="profile-tabpanel-subscriptions"
          aria-labelledby="profile-tab-subscriptions"
        >
          {subscriptionsIsInitialLoading ? (
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              Loading…
            </p>
          ) : showSubscriptionsEmptyState ? (
            <div className="w-full max-w-[560px]">
              <EmptyStateCard
                title="Nothing found."
                description="You have not subscribed to any authors yet."
                actionLabel="Go to creators"
                actionTo="/creators"
              />
            </div>
          ) : (
            <ul
              ref={subscriptionsListRef}
              className="grid grid-cols-2 gap-x-4 gap-y-6 min-[768px]:gap-x-6 min-[768px]:gap-y-8 min-[1440px]:grid-cols-4 min-[1440px]:gap-x-8 min-[1440px]:gap-y-10"
            >
              {subscriptionsItems.map((creator, index) => (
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

          {subscriptionsErrorMessage ? (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 min-[1440px]:justify-start">
              <p className="text-sm font-medium text-[hsl(var(--destructive))]">
                {subscriptionsErrorMessage}
              </p>
              <button
                type="button"
                onClick={retrySubscriptionsFailedPage}
                className="inline-flex h-9 items-center justify-center rounded-full border border-[#8ea59d] px-4 text-sm font-semibold text-[#1f3533]"
              >
                Retry
              </button>
            </div>
          ) : null}

          <LoadMoreBtn
            visible={subscriptionsHasNextPage && !showSubscriptionsEmptyState}
            isPending={subscriptionsIsLoadingMore}
            onClick={handleLoadMoreSubscriptions}
            label="Load more"
          />
        </div>
      )}
    </section>
  );
};
