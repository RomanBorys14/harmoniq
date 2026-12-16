import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  apiClient,
  isRequestAborted,
  type Article,
  type Page,
  type PublicUser,
} from "@/api";
import { SectionTitle } from "../components/ui/SectionTitle";
import { ArticleCard } from "../components/ui/ArticleCard";
import { CreatorCard } from "../components/ui/CreatorCard";
import { LinkButton } from "../components/ui/Button";
import { EmptyStateCard } from "../components/ui/EmptyStateCard";
import {
  mapApiArticlePageToCardPage,
  mapApiCreatorPageToCardPage,
  type ArticleCardModel,
  type CreatorCardModel,
} from "@/view-models/content";

const POPULAR_PER_PAGE = 4;
const CREATORS_PER_PAGE = 6;
const DESKTOP_WIDE_BREAKPOINT = 1440;

export const HomePage = () => {
  const location = useLocation();
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth);
  const [popularArticles, setPopularArticles] = useState<ArticleCardModel[]>(
    [],
  );
  const [topCreators, setTopCreators] = useState<CreatorCardModel[]>([]);
  const [isPopularLoading, setIsPopularLoading] = useState(true);
  const [isCreatorsLoading, setIsCreatorsLoading] = useState(true);
  const [popularError, setPopularError] = useState<string | null>(null);
  const [creatorsError, setCreatorsError] = useState<string | null>(null);
  const [popularRetryKey, setPopularRetryKey] = useState(0);
  const [creatorsRetryKey, setCreatorsRetryKey] = useState(0);

  useEffect(() => {
    const onResize = () => {
      setViewportWidth(window.innerWidth);
    };

    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) {
      return;
    }

    const sectionId = location.hash.replace("#", "");
    let timerId: number | null = null;
    let attempts = 0;

    const scrollToSection = () => {
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      attempts += 1;
      if (attempts < 20) {
        timerId = window.setTimeout(scrollToSection, 60);
      }
    };

    scrollToSection();

    return () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
    };
  }, [location.hash, location.pathname]);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    const fetchPopularArticles = async () => {
      setIsPopularLoading(true);
      setPopularError(null);

      try {
        const response = await apiClient.get<Page<Article>>(
          `/articles?type=popular&page=1&perPage=${POPULAR_PER_PAGE}`,
          { signal: controller.signal },
        );

        if (!isMounted) {
          return;
        }

        const normalized = mapApiArticlePageToCardPage(response);
        setPopularArticles(
          Array.isArray(normalized.data) ? normalized.data : [],
        );
      } catch (error) {
        if (isRequestAborted(error) || !isMounted) {
          return;
        }

        setPopularArticles([]);
        setPopularError("Failed to load popular articles.");
      } finally {
        if (isMounted) {
          setIsPopularLoading(false);
        }
      }
    };

    void fetchPopularArticles();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [popularRetryKey]);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    const fetchTopCreators = async () => {
      setIsCreatorsLoading(true);
      setCreatorsError(null);

      try {
        const response = await apiClient.get<Page<PublicUser>>(
          `/users?page=1&perPage=${CREATORS_PER_PAGE}`,
          { signal: controller.signal },
        );

        if (!isMounted) {
          return;
        }

        const normalized = mapApiCreatorPageToCardPage(response);
        setTopCreators(Array.isArray(normalized.data) ? normalized.data : []);
      } catch (error) {
        if (isRequestAborted(error) || !isMounted) {
          return;
        }

        setTopCreators([]);
        setCreatorsError("Failed to load top creators.");
      } finally {
        if (isMounted) {
          setIsCreatorsLoading(false);
        }
      }
    };

    void fetchTopCreators();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [creatorsRetryKey]);

  const visiblePopularArticles = useMemo(() => {
    const limit = viewportWidth >= DESKTOP_WIDE_BREAKPOINT ? 3 : 4;
    return popularArticles.slice(0, limit);
  }, [popularArticles, viewportWidth]);

  const handleScrollToArticles = () => {
    const target = document.getElementById("articles");
    target?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="space-y-16">
      <section
        id="home"
        className="-mt-1 grid items-start gap-6 min-[768px]:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] min-[768px]:gap-8 min-[1440px]:-mt-3 min-[1440px]:grid-cols-[minmax(0,1fr)_minmax(0,1.26fr)] min-[1440px]:gap-9"
      >
        <div className="order-2 space-y-6 min-[768px]:order-1 min-[768px]:space-y-7 min-[768px]:pt-1 min-[1440px]:space-y-8 min-[1440px]:pt-2">
          <h1 className="max-w-[340px] text-[52px] font-extrabold leading-[0.94] tracking-[-0.045em] text-[var(--layout-text)] min-[375px]:max-w-[360px] min-[375px]:text-[56px] min-[768px]:max-w-[360px] min-[768px]:text-[42px] min-[1024px]:max-w-[440px] min-[1024px]:text-[54px] min-[1280px]:max-w-[500px] min-[1280px]:text-[62px] min-[1440px]:max-w-[560px] min-[1440px]:text-[76px] min-[1440px]:leading-[0.9] min-[1440px]:text-[#1f3a37]">
            Find your
            <br />
            <span className="font-black italic">harmony</span> in
            <br />
            community
          </h1>
          <div className="flex flex-col gap-3 pt-1 min-[768px]:items-start min-[768px]:gap-4 min-[1440px]:flex-row min-[1440px]:items-center">
            <button
              type="button"
              onClick={handleScrollToArticles}
              className="inline-flex h-12 w-full items-center justify-center rounded-full border border-[var(--layout-button)] bg-[var(--layout-button)] px-9 text-[17px] font-bold text-white transition-colors hover:bg-[#557b66] min-[768px]:w-[220px] min-[1440px]:w-auto min-[1440px]:border-[#6f8f87] min-[1440px]:bg-[#6f8f87] min-[1440px]:hover:bg-[#5f7f77]"
            >
              Go to Articles
            </button>
            <LinkButton
              to="/register"
              variant="outline"
              className="h-12 w-full rounded-full border-[var(--layout-forest)] bg-transparent px-9 text-[17px] font-bold text-[var(--layout-forest)] hover:bg-[var(--layout-surface)] min-[768px]:w-[220px] min-[1440px]:w-auto min-[1440px]:border-[#6f8f87] min-[1440px]:text-[#1f3533] min-[1440px]:hover:bg-[#ecf3ef]"
            >
              Register
            </LinkButton>
          </div>
        </div>

        <div className="order-1 relative h-[232px] min-[375px]:h-[250px] min-[768px]:order-2 min-[768px]:h-[312px] min-[1024px]:h-[350px] min-[1440px]:h-[390px]">
          <svg className="absolute h-0 w-0" aria-hidden="true">
            <defs>
              <clipPath
                id="hero-stepped-mask"
                clipPathUnits="objectBoundingBox"
              >
                <path d="M 0.43 0 H 0.955 C 0.982 0 1 0.024 1 0.058 V 0.31 C 1 0.345 0.982 0.368 0.945 0.368 H 0.925 C 0.895 0.368 0.88 0.392 0.88 0.425 V 0.72 C 0.88 0.76 0.855 0.785 0.82 0.785 H 0.765 C 0.725 0.785 0.705 0.812 0.705 0.845 V 0.942 C 0.705 0.978 0.683 1 0.65 1 H 0.045 C 0.015 1 0 0.978 0 0.942 V 0.645 C 0 0.608 0.02 0.585 0.055 0.585 H 0.075 C 0.105 0.585 0.12 0.56 0.12 0.525 V 0.368 C 0.12 0.333 0.143 0.308 0.18 0.308 H 0.31 C 0.348 0.308 0.37 0.283 0.37 0.248 V 0.058 C 0.37 0.024 0.393 0 0.43 0 Z" />
              </clipPath>
            </defs>
          </svg>

          <div
            className="h-full w-full overflow-hidden"
            style={{
              clipPath: "url(#hero-stepped-mask)",
              WebkitClipPath: "url(#hero-stepped-mask)",
            }}
          >
            <img
              src="/image/uploaded-asset-1793224228647-0.png"
              alt="Person sitting and looking at mountains"
              className="h-full w-full object-cover object-[center_30%] min-[768px]:object-center"
            />
          </div>
        </div>
      </section>

      <section
        id="about"
        className="space-y-4 min-[768px]:space-y-5 min-[1440px]:space-y-0"
      >
        <div className="grid grid-cols-1 gap-4 min-[768px]:grid-cols-2 min-[768px]:gap-5 min-[1440px]:hidden">
          <article className="rounded-[28px] bg-[#e5f0ea] p-6 min-[768px]:h-[326px] min-[768px]:p-7">
            <h2 className="text-[44px] font-black leading-[1] tracking-tight text-[#0f2b33] min-[768px]:text-[32px] min-[1024px]:text-[38px]">
              About us
            </h2>
            <p className="mt-5 text-[15px] leading-[1.45] text-[#1f3533]">
              Harmoniq is a mindful publishing platform dedicated to mental
              health and well-being. We bring together writers, thinkers, and
              readers who believe that open, thoughtful stories can heal,
              inspire, and connect. Whether you are here to share your journey,
              learn from others, or simply find a quiet moment in your day, this
              is your space to slow down, reflect, and grow.
            </p>
          </article>

          <div className="overflow-hidden rounded-[28px] min-[768px]:h-[326px]">
            <img
              src="/image/uploaded-asset-1793227481751-0.jpeg"
              alt="Lotus flower in blue light"
              className="h-[250px] w-full object-cover object-center min-[375px]:h-[278px] min-[768px]:h-full"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] min-[1440px]:hidden">
          <img
            src="/image/uploaded-asset-1793227948507-0.jpeg"
            alt="Friends standing together at sunset"
            className="h-[250px] w-full object-cover min-[375px]:h-[280px] min-[768px]:h-[350px]"
          />
        </div>

        <div className="hidden min-[1440px]:grid min-[1440px]:grid-cols-12 min-[1440px]:gap-5">
          <div className="col-span-12 grid grid-cols-[496px_704px] gap-5">
            <article className="h-[326px] rounded-[28px] bg-[#e5f0ea] p-8">
              <h2 className="text-[44px] font-black leading-[1] tracking-tight text-[#0f2b33]">
                About us
              </h2>
              <p className="mt-5 max-w-[390px] text-[15px] leading-[1.45] text-[#1f3533]">
                Harmoniq is a mindful publishing platform dedicated to mental
                health and well-being. We bring together writers, thinkers, and
                readers who believe that open, thoughtful stories can heal,
                inspire, and connect. Whether you are here to share your
                journey, learn from others, or simply find a quiet moment in
                your day, this is your space to slow down, reflect, and grow.
              </p>
            </article>

            <div className="h-[326px] overflow-hidden rounded-[28px]">
              <img
                src="/image/uploaded-asset-1793227481751-0.jpeg"
                alt="Lotus flower in blue light"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="col-span-12 grid grid-cols-[808px_392px] gap-5">
            <div className="overflow-hidden rounded-[28px]">
              <img
                src="/image/uploaded-asset-1793227948507-0.jpeg"
                alt="Friends standing together at sunset"
                className="h-[398px] w-full object-cover"
              />
            </div>

            <div className="overflow-hidden rounded-[28px]">
              <img
                src="/image/photo-1506126613408-eca07ce68773.avif"
                alt="Meditation at sunset"
                className="h-[398px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="articles">
        <SectionTitle
          title="Popular Articles"
          action={
            <div className="w-full min-[768px]:w-auto">
              <Link
                to="/articles"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#1f3533] underline underline-offset-4"
              >
                Go to all Articles
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          }
        />

        {isPopularLoading ? (
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            Loading…
          </p>
        ) : popularError ? (
          <div className="flex flex-wrap items-center gap-3 rounded-[20px] border border-[#9cb3ab] bg-[#e7f1eb] p-4">
            <p className="text-sm font-medium text-[hsl(var(--destructive))]">
              {popularError}
            </p>
            <button
              type="button"
              onClick={() => {
                setPopularRetryKey((value) => value + 1);
              }}
              className="inline-flex h-9 items-center justify-center rounded-full border border-[#8ea59d] px-4 text-sm font-semibold text-[#1f3533]"
            >
              Retry
            </button>
          </div>
        ) : visiblePopularArticles.length === 0 ? (
          <div className="w-full max-w-[560px]">
            <EmptyStateCard
              title="No popular articles yet."
              description="There are no popular articles available right now."
              actionLabel="Go to all Articles"
              actionTo="/articles"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 min-[768px]:grid-cols-2 min-[768px]:gap-6 min-[1440px]:grid-cols-3">
            {visiblePopularArticles.map((article) => (
              <ArticleCard key={article._id} article={article} />
            ))}
          </div>
        )}
      </section>

      <section id="creators">
        <SectionTitle
          title="Top Creators"
          action={
            <div className="w-full min-[768px]:w-auto">
              <Link
                to="/creators"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#1f3533] underline underline-offset-4"
              >
                Go to all Creators
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          }
        />

        {isCreatorsLoading ? (
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            Loading…
          </p>
        ) : creatorsError ? (
          <div className="flex flex-wrap items-center gap-3 rounded-[20px] border border-[#9cb3ab] bg-[#e7f1eb] p-4">
            <p className="text-sm font-medium text-[hsl(var(--destructive))]">
              {creatorsError}
            </p>
            <button
              type="button"
              onClick={() => {
                setCreatorsRetryKey((value) => value + 1);
              }}
              className="inline-flex h-9 items-center justify-center rounded-full border border-[#8ea59d] px-4 text-sm font-semibold text-[#1f3533]"
            >
              Retry
            </button>
          </div>
        ) : topCreators.length === 0 ? (
          <div className="w-full max-w-[560px]">
            <EmptyStateCard
              title="No creators yet."
              description="Top creators list is empty right now."
              actionLabel="Go to all Creators"
              actionTo="/creators"
            />
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 min-[768px]:grid-cols-3 min-[768px]:gap-x-6 min-[768px]:gap-y-8 min-[1440px]:grid-cols-6 min-[1440px]:gap-6">
            {topCreators.map((creator) => (
              <li key={creator._id} className="flex justify-center">
                <CreatorCard creator={creator} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};
