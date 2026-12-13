import { useCallback, useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ArticlesList } from "@/components/ui/ArticlesList";
import { EmptyStateCard } from "@/components/ui/EmptyStateCard";
import { LoadMoreBtn } from "@/components/ui/LoadMoreBtn";
import { usePageList } from "@/hooks/usePageList";
import { useAuth } from "@/state/auth";
import {
  mapApiArticlePageToCardPage,
  type ArticleCardModel,
} from "@/view-models/content";
import {
  apiClient,
  isApiHttpError,
  isRequestAborted,
  type Article,
  type Page,
  type PublicUser,
} from "@/api";

const PER_PAGE = 12;

type SubscribeResponse = {
  subscriptions?: string[];
  subscribersCount?: number;
};

const getUserInitial = (name: string): string =>
  name.trim().slice(0, 1).toUpperCase();

const resolveAuthorError = (error: unknown): string => {
  if (isApiHttpError(error)) {
    if (error.status === 400 || error.status === 404) {
      return "Author not found.";
    }
    return error.message || "Failed to load author profile.";
  }

  return "Failed to load author profile.";
};

const emptyArticlesPage = <T extends { _id: string }>(
  page: number,
): Page<T> => {
  return {
    data: [],
    page,
    perPage: PER_PAGE,
    totalItems: 0,
    totalPages: 1,
    hasNextPage: false,
  };
};

export const AuthorProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { status, isAuthenticated, user, updateUser, runProtected } = useAuth();

  const [author, setAuthor] = useState<PublicUser | null>(null);
  const [isAuthorLoading, setIsAuthorLoading] = useState(false);
  const [authorError, setAuthorError] = useState<string | null>(null);
  const [reloadAuthorToken, setReloadAuthorToken] = useState(0);
  const [isSubscribePending, setIsSubscribePending] = useState(false);
  const [subscribeError, setSubscribeError] = useState<string | null>(null);

  const listRef = useRef<HTMLUListElement | null>(null);
  const nextPortionStartRef = useRef<number | null>(null);
  const authorRequestIdRef = useRef(0);

  const isSelfProfile =
    Boolean(id) && status !== "checking" && isAuthenticated && user?._id === id;

  useEffect(() => {
    if (isSelfProfile) {
      navigate("/profile", { replace: true });
    }
  }, [isSelfProfile, navigate]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [id]);

  useEffect(() => {
    if (!id || status === "checking" || isSelfProfile) {
      return;
    }

    const requestId = authorRequestIdRef.current + 1;
    authorRequestIdRef.current = requestId;

    const controller = new AbortController();

    setIsAuthorLoading(true);
    setAuthorError(null);
    setAuthor(null);

    void apiClient
      .get<PublicUser>(`/users/${id}`, { signal: controller.signal })
      .then((response) => {
        if (authorRequestIdRef.current !== requestId) {
          return;
        }

        setAuthor(response);
      })
      .catch((error: unknown) => {
        if (
          isRequestAborted(error) ||
          authorRequestIdRef.current !== requestId
        ) {
          return;
        }

        setAuthorError(resolveAuthorError(error));
      })
      .finally(() => {
        if (authorRequestIdRef.current === requestId) {
          setIsAuthorLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [id, isSelfProfile, reloadAuthorToken, status]);

  const canLoadArticles =
    Boolean(id) && status !== "checking" && !isSelfProfile;

  const isSubscribedToAuthor = Boolean(
    author?._id && user?.subscriptions.includes(author._id),
  );

  const canSubscribe =
    Boolean(author?._id) &&
    isAuthenticated &&
    !isSelfProfile &&
    !isSubscribedToAuthor;

  const canUnsubscribe =
    Boolean(author?._id) &&
    isAuthenticated &&
    !isSelfProfile &&
    isSubscribedToAuthor;

  const showGuestLoginPrompt =
    Boolean(author?._id) && !isAuthenticated && !isSelfProfile;

  const applySubscriptionState = (
    response: SubscribeResponse,
    fallbackSubscribersCount: (current: number) => number,
  ) => {
    const nextSubscriptions = Array.isArray(response.subscriptions)
      ? response.subscriptions
      : (user?.subscriptions ?? []);

    updateUser((prevUser) => {
      if (!prevUser) {
        return prevUser;
      }

      return {
        ...prevUser,
        subscriptions: nextSubscriptions,
      };
    });

    setAuthor((prevAuthor) => {
      if (!prevAuthor) {
        return prevAuthor;
      }

      const currentCount = prevAuthor.subscribersCount ?? 0;

      return {
        ...prevAuthor,
        subscribersCount:
          typeof response.subscribersCount === "number"
            ? response.subscribersCount
            : fallbackSubscribersCount(currentCount),
      };
    });
  };

  const handleSubscribe = async () => {
    if (!author?._id || !canSubscribe || isSubscribePending) {
      return;
    }

    setIsSubscribePending(true);
    setSubscribeError(null);

    try {
      const response = await runProtected(() =>
        apiClient.post<SubscribeResponse>(`/users/${author._id}/subscribe`),
      );

      applySubscriptionState(response, (currentCount) => currentCount + 1);
    } catch (error) {
      setSubscribeError(
        isApiHttpError(error)
          ? error.message
          : "Failed to subscribe. Please try again.",
      );
    } finally {
      setIsSubscribePending(false);
    }
  };

  const handleUnsubscribe = async () => {
    if (!author?._id || !canUnsubscribe || isSubscribePending) {
      return;
    }

    setIsSubscribePending(true);
    setSubscribeError(null);

    try {
      const response = await runProtected(() =>
        apiClient.delete<SubscribeResponse>(`/users/${author._id}/subscribe`),
      );

      applySubscriptionState(response, (currentCount) =>
        Math.max(0, currentCount - 1),
      );
    } catch (error) {
      setSubscribeError(
        isApiHttpError(error)
          ? error.message
          : "Failed to unsubscribe. Please try again.",
      );
    } finally {
      setIsSubscribePending(false);
    }
  };

  const fetchPage = useCallback(
    (page: number, signal: AbortSignal): Promise<Page<ArticleCardModel>> => {
      if (!id || !canLoadArticles) {
        return Promise.resolve(emptyArticlesPage<ArticleCardModel>(page));
      }

      return apiClient
        .get<
          Page<Article>
        >(`/users/${id}/articles?page=${page}&perPage=${PER_PAGE}`, { signal })
        .then(mapApiArticlePageToCardPage);
    },
    [canLoadArticles, id],
  );

  const {
    items,
    totalItems,
    hasNextPage,
    isInitialLoading,
    isLoadingMore,
    errorMessage,
    loadNextPage,
    retryFailedPage,
  } = usePageList<ArticleCardModel>({
    queryKey: `author-articles:${canLoadArticles ? id : "idle"}`,
    fetchPage,
  });

  useEffect(() => {
    nextPortionStartRef.current = null;
    setSubscribeError(null);
    setIsSubscribePending(false);
  }, [id]);

  useEffect(() => {
    if (isLoadingMore) {
      return;
    }

    const startIndex = nextPortionStartRef.current;
    if (startIndex === null || items.length <= startIndex) {
      return;
    }

    const target = listRef.current?.querySelector<HTMLElement>(
      `[data-article-index="${startIndex}"]`,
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

  if (!id) {
    return <Navigate to="/creators" replace />;
  }

  if (status === "checking" || isSelfProfile) {
    return (
      <section>
        <p className="text-sm text-[hsl(var(--muted-foreground))]">Loading…</p>
      </section>
    );
  }

  if (authorError && !author) {
    return (
      <section className="mx-auto w-full max-w-[720px] rounded-[24px] bg-[#e4eee8] p-6 text-center min-[768px]:p-8">
        <h1 className="text-2xl font-extrabold text-[#111111] min-[768px]:text-3xl">
          {authorError}
        </h1>
        <div className="mt-6 flex flex-col items-center gap-3 min-[393px]:flex-row min-[393px]:justify-center">
          <button
            type="button"
            onClick={() => {
              setReloadAuthorToken((value) => value + 1);
            }}
            className="inline-flex h-11 min-w-[168px] items-center justify-center rounded-full border border-[#6f8f87] px-6 text-sm font-semibold text-[#1f3533] transition-colors hover:bg-[#d6e4dd]"
          >
            Retry
          </button>
          <Link
            to="/creators"
            className="inline-flex h-11 min-w-[168px] items-center justify-center rounded-full bg-[#62877e] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#567a72]"
          >
            Back to authors
          </Link>
        </div>
      </section>
    );
  }

  if (!author || isAuthorLoading) {
    return (
      <section>
        <p className="text-sm text-[hsl(var(--muted-foreground))]">Loading…</p>
      </section>
    );
  }

  return (
    <section className="space-y-6 min-[768px]:space-y-8">
      <div className="flex items-center gap-4 min-[768px]:gap-5 min-[1440px]:gap-6">
        {author.avatarUrl ? (
          <img
            src={author.avatarUrl}
            alt={author.name}
            className="h-[88px] w-[88px] rounded-full object-cover min-[768px]:h-[104px] min-[768px]:w-[104px] min-[1440px]:h-[120px] min-[1440px]:w-[120px]"
          />
        ) : (
          <div className="inline-flex h-[88px] w-[88px] items-center justify-center rounded-full border border-[hsl(var(--border))] bg-white text-3xl font-extrabold text-[#1f3533] min-[768px]:h-[104px] min-[768px]:w-[104px] min-[768px]:text-4xl min-[1440px]:h-[120px] min-[1440px]:w-[120px] min-[1440px]:text-5xl">
            {getUserInitial(author.name || "U")}
          </div>
        )}

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 min-[768px]:gap-3">
            <h1 className="text-[38px] font-extrabold leading-none text-[#111111] min-[768px]:text-[46px] min-[1440px]:text-[54px]">
              {author.name}
            </h1>

            {canSubscribe ? (
              <button
                type="button"
                onClick={() => {
                  void handleSubscribe();
                }}
                disabled={isSubscribePending}
                aria-busy={isSubscribePending}
                className="inline-flex h-10 items-center justify-center rounded-full border border-[#6f8f87] bg-[#6f8f87] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#5f7f77] disabled:cursor-not-allowed disabled:opacity-60 min-[768px]:h-11 min-[768px]:px-6"
              >
                {isSubscribePending ? "Subscribing..." : "Subscribe"}
              </button>
            ) : null}

            {canUnsubscribe ? (
              <button
                type="button"
                onClick={() => {
                  void handleUnsubscribe();
                }}
                disabled={isSubscribePending}
                aria-busy={isSubscribePending}
                className="inline-flex h-10 items-center justify-center rounded-full border border-[#6f8f87] bg-transparent px-4 text-sm font-semibold text-[#1f3533] transition-colors hover:bg-[#d6e4dd] disabled:cursor-not-allowed disabled:opacity-60 min-[768px]:h-11 min-[768px]:px-6"
              >
                {isSubscribePending ? "Unsubscribing..." : "Unsubscribe"}
              </button>
            ) : null}

            {showGuestLoginPrompt ? (
              <Link
                to="/login"
                className="inline-flex h-10 items-center justify-center rounded-full border border-[#6f8f87] bg-[#6f8f87] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#5f7f77] min-[768px]:h-11 min-[768px]:px-6"
              >
                Login to subscribe
              </Link>
            ) : null}
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
            <p className="text-[22px] font-bold leading-none text-[#111111] min-[768px]:text-[26px] min-[1440px]:text-[30px]">
              {author.articlesCount} articles
            </p>
            <p className="text-[16px] font-semibold text-[#1f3533] min-[768px]:text-[18px] min-[1440px]:text-[20px]">
              {author.subscribersCount ?? 0} subscribers
            </p>
          </div>

          {subscribeError ? (
            <p className="mt-2 text-sm font-medium text-[hsl(var(--destructive))]">
              {subscribeError}
            </p>
          ) : null}
        </div>
      </div>

      {showEmptyState ? (
        <div className="w-full max-w-[560px]">
          <EmptyStateCard
            title="Nothing found."
            description="This author has no published articles yet."
            actionLabel="Go to articles"
            actionTo="/articles"
          />
        </div>
      ) : (
        <ArticlesList items={items} listRef={listRef} />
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
    </section>
  );
};
