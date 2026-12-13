import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  apiClient,
  isApiHttpError,
  isRequestAborted,
  type Article,
} from "@/api";
import { ButtonAddToBookmarks } from "@/components/ui/ButtonAddToBookmarks";
import { ArticleTextContent } from "@/components/ui/ArticleTextContent";

type Recommendation = Pick<Article, "_id" | "title" | "owner">;

const formatArticleDate = (rawDate: string): string => {
  if (!rawDate) {
    return "";
  }

  if (/^\d{2}\.\d{2}\.\d{4}$/u.test(rawDate)) {
    return rawDate;
  }

  const isoDateMatch = rawDate.match(/^(\d{4})-(\d{2})-(\d{2})/u);
  if (isoDateMatch) {
    const [, year, month, day] = isoDateMatch;
    return `${day}.${month}.${year}`;
  }

  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) {
    return rawDate;
  }

  const day = String(parsed.getUTCDate()).padStart(2, "0");
  const month = String(parsed.getUTCMonth() + 1).padStart(2, "0");
  const year = String(parsed.getUTCFullYear());

  return `${day}.${month}.${year}`;
};

const resolveArticleError = (error: unknown): string => {
  if (isApiHttpError(error)) {
    if (error.status === 400 || error.status === 404) {
      return "Article not found.";
    }
    return error.message || "Failed to load article.";
  }

  return "Failed to load article.";
};

export const ArticleDetailsPage = () => {
  const { articleId } = useParams();

  const [article, setArticle] = useState<Article | null>(null);
  const [isArticleLoading, setIsArticleLoading] = useState(false);
  const [articleError, setArticleError] = useState<string | null>(null);

  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isRecommendationsLoading, setIsRecommendationsLoading] =
    useState(false);

  const [reloadToken, setReloadToken] = useState(0);

  const articleRequestIdRef = useRef(0);
  const recommendationsRequestIdRef = useRef(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [articleId]);

  useEffect(() => {
    if (!articleId) {
      return;
    }

    const requestId = articleRequestIdRef.current + 1;
    articleRequestIdRef.current = requestId;

    const controller = new AbortController();
    setIsArticleLoading(true);
    setArticleError(null);
    setArticle(null);

    void apiClient
      .get<Article>(`/articles/${articleId}`, { signal: controller.signal })
      .then((response) => {
        if (articleRequestIdRef.current !== requestId) {
          return;
        }

        setArticle(response);
      })
      .catch((error: unknown) => {
        if (
          isRequestAborted(error) ||
          articleRequestIdRef.current !== requestId
        ) {
          return;
        }

        setArticleError(resolveArticleError(error));
      })
      .finally(() => {
        if (articleRequestIdRef.current === requestId) {
          setIsArticleLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [articleId, reloadToken]);

  useEffect(() => {
    if (!articleId) {
      return;
    }

    const requestId = recommendationsRequestIdRef.current + 1;
    recommendationsRequestIdRef.current = requestId;

    const controller = new AbortController();
    setIsRecommendationsLoading(true);
    setRecommendations([]);

    void apiClient
      .get<Recommendation[]>(`/articles/${articleId}/recommendations`, {
        signal: controller.signal,
      })
      .then((response) => {
        if (recommendationsRequestIdRef.current !== requestId) {
          return;
        }

        setRecommendations(response.slice(0, 3));
      })
      .catch((error: unknown) => {
        if (
          isRequestAborted(error) ||
          recommendationsRequestIdRef.current !== requestId
        ) {
          return;
        }

        setRecommendations([]);
      })
      .finally(() => {
        if (recommendationsRequestIdRef.current === requestId) {
          setIsRecommendationsLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [articleId, reloadToken]);

  const publicationDate = useMemo(
    () => (article ? formatArticleDate(article.date) : ""),
    [article],
  );

  if (!articleId) {
    return <Navigate to="/articles" replace />;
  }

  if (isArticleLoading && !article) {
    return (
      <section className="space-y-5">
        <div className="h-11 w-[72%] animate-pulse rounded-xl bg-[#dce8e2] min-[768px]:h-14 min-[768px]:w-[62%] min-[1440px]:w-[58%]" />
        <div className="h-[220px] animate-pulse rounded-[20px] bg-[#dce8e2] min-[768px]:h-[360px] min-[1440px]:h-[560px]" />
        <div className="h-64 animate-pulse rounded-[20px] bg-[#dce8e2]" />
      </section>
    );
  }

  if (articleError && !article) {
    return (
      <section className="mx-auto w-full max-w-[720px] rounded-[24px] bg-[#e4eee8] p-6 text-center min-[768px]:p-8">
        <h1 className="text-2xl font-extrabold text-[#111111] min-[768px]:text-3xl">
          {articleError}
        </h1>
        <div className="mt-6 flex flex-col items-center gap-3 min-[393px]:flex-row min-[393px]:justify-center">
          <button
            type="button"
            onClick={() => {
              setReloadToken((value) => value + 1);
            }}
            className="inline-flex h-11 min-w-[168px] items-center justify-center rounded-full border border-[#6f8f87] px-6 text-sm font-semibold text-[#1f3533] transition-colors hover:bg-[#d6e4dd]"
          >
            Retry
          </button>
          <Link
            to="/articles"
            className="inline-flex h-11 min-w-[168px] items-center justify-center rounded-full bg-[#62877e] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#567a72]"
          >
            Back to articles
          </Link>
        </div>
      </section>
    );
  }

  if (!article) {
    return null;
  }

  return (
    <section className="space-y-4 min-[768px]:space-y-6 min-[1440px]:space-y-8">
      <h1 className="min-w-0 max-w-[1080px] break-words text-[36px] font-extrabold leading-[1.12] text-[#111111] [overflow-wrap:anywhere] min-[768px]:text-[52px] min-[768px]:leading-[1.08] min-[1440px]:text-[56px]">
        {article.title}
      </h1>

      <img
        src={article.img}
        alt={article.title}
        className="h-[186px] w-full rounded-[20px] object-cover min-[768px]:h-[340px] min-[1440px]:h-[560px] min-[1440px]:rounded-[24px]"
      />

      <div className="grid gap-6 min-[768px]:gap-8 min-[1440px]:grid-cols-[minmax(0,1fr)_392px] min-[1440px]:items-start min-[1440px]:gap-8">
        <ArticleTextContent
          text={article.text}
          className="min-w-0 space-y-4 text-[19px] text-[#121212] [overflow-wrap:anywhere] min-[768px]:text-[21px] min-[1440px]:text-[22px]"
          paragraphClassName="min-w-0 break-words leading-[1.45] [overflow-wrap:anywhere] min-[768px]:leading-[1.48] min-[1440px]:leading-[1.5]"
          listClassName="min-w-0 space-y-2 pl-6 [overflow-wrap:anywhere]"
          listItemClassName="min-w-0 break-words leading-[1.45] [overflow-wrap:anywhere] min-[768px]:leading-[1.48] min-[1440px]:leading-[1.5]"
        />

        <div className="min-w-0 space-y-4">
          <aside className="rounded-[24px] bg-[#dfeae4] p-4 min-[768px]:p-5">
            <div className="space-y-1 border-b border-[#c7d8d0] pb-3 min-[768px]:pb-4">
              <p className="text-sm text-[#111111]">
                <span className="font-semibold">Author:</span>{" "}
                <Link
                  to={`/authors/${article.owner._id}`}
                  className="font-medium underline underline-offset-2 [overflow-wrap:anywhere]"
                >
                  {article.owner.name}
                </Link>
              </p>
              <p className="text-sm text-[#111111]">
                <span className="font-semibold">Publication date:</span>{" "}
                {publicationDate}
              </p>
            </div>

            <div className="pt-3 min-[768px]:pt-4">
              <h2 className="text-[34px] font-extrabold leading-[1.06] text-[#111111]">
                You can also interested
              </h2>

              {recommendations.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {recommendations.map((item) => (
                    <li
                      key={item._id}
                      className="flex items-center justify-between gap-3 rounded-[18px] bg-white px-4 py-3"
                    >
                      <Link
                        to={`/articles/${item._id}`}
                        className="min-w-0 flex-1"
                      >
                        <p className="line-clamp-2 text-sm font-semibold leading-snug text-[#111111]">
                          {item.title}
                        </p>
                        <p className="mt-1 truncate text-xs text-[#2f4743]">
                          {item.owner.name}
                        </p>
                      </Link>

                      <Link
                        to={`/articles/${item._id}`}
                        aria-label="Open recommendation"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#6f8f87] text-[#1f3533]"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M8 5l8 7-8 7" />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}

              {isRecommendationsLoading ? (
                <div className="mt-4 space-y-3">
                  <div className="h-16 animate-pulse rounded-[18px] bg-white/70" />
                  <div className="h-16 animate-pulse rounded-[18px] bg-white/70" />
                  <div className="h-16 animate-pulse rounded-[18px] bg-white/70" />
                </div>
              ) : null}
            </div>
          </aside>

          <ButtonAddToBookmarks articleId={article._id} variant="full" />

          <Link
            to="/articles"
            className="inline-flex w-full justify-center text-sm font-semibold text-[#24443e] underline underline-offset-2"
          >
            Back to articles
          </Link>
        </div>
      </div>
    </section>
  );
};
