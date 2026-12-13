import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SectionTitle } from "../components/ui/SectionTitle";
import { ArticlesList } from "@/components/ui/ArticlesList";
import { EmptyStateCard } from "@/components/ui/EmptyStateCard";
import { mapApiArticlePageToCardPage } from "@/view-models/content";
import {
  apiClient,
  isApiHttpError,
  isRequestAborted,
  type Article,
  type Page,
} from "@/api";

type CategoryMode = {
  id: string;
  name: string;
};

type PaginationItem = number | "ellipsis";

const DEFAULT_MODE = "general";
const PER_PAGE = 12;
const MAX_PAGE_BUTTONS = 5;

const toCategoryLabel = (category: CategoryMode): string => {
  if (category.id === DEFAULT_MODE) {
    return "All";
  }

  return category.name;
};

const parsePositiveInt = (value: string | null, fallback: number): number => {
  const numeric = Number(value);
  if (!Number.isInteger(numeric) || numeric < 1) {
    return fallback;
  }

  return numeric;
};

const buildPaginationItems = (
  totalPages: number,
  page: number,
): PaginationItem[] => {
  if (totalPages <= MAX_PAGE_BUTTONS + 2) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const maxMiddleButtons = MAX_PAGE_BUTTONS - 2;
  const start = Math.max(2, page - Math.floor(maxMiddleButtons / 2));
  const end = Math.min(totalPages - 1, start + maxMiddleButtons - 1);
  const adjustedStart = Math.max(2, end - maxMiddleButtons + 1);

  const items: PaginationItem[] = [1];

  if (adjustedStart > 2) {
    items.push("ellipsis");
  }

  for (let value = adjustedStart; value <= end; value += 1) {
    items.push(value);
  }

  if (end < totalPages - 1) {
    items.push("ellipsis");
  }

  items.push(totalPages);

  return items;
};

export const ArticlesPage = () => {
  const [categories, setCategories] = useState<CategoryMode[]>([]);
  const [categoriesPending, setCategoriesPending] = useState(false);
  const [categoriesError, setCategoriesError] = useState("");
  const [items, setItems] = useState<
    ReturnType<typeof mapApiArticlePageToCardPage>["data"]
  >([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [articlesPending, setArticlesPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [reloadTick, setReloadTick] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedTypeParam = searchParams.get("type")?.trim();
  const selectedType = selectedTypeParam ? selectedTypeParam : DEFAULT_MODE;
  const currentPage = parsePositiveInt(searchParams.get("page"), 1);

  const updateRouteState = useCallback(
    (type: string, page: number, replace = false) => {
      const nextParams = new URLSearchParams(searchParams);

      if (type === DEFAULT_MODE) {
        nextParams.delete("type");
      } else {
        nextParams.set("type", type);
      }

      if (page <= 1) {
        nextParams.delete("page");
      } else {
        nextParams.set("page", String(page));
      }

      setSearchParams(nextParams, { replace });
    },
    [searchParams, setSearchParams],
  );

  const loadCategories = useCallback(
    async (signal?: AbortSignal) => {
      setCategoriesPending(true);
      setCategoriesError("");

      try {
        const response = await apiClient.get<unknown>("/categories", {
          signal,
        });

        const normalizedCategories = (
          Array.isArray(response)
            ? response
            : response &&
                typeof response === "object" &&
                Array.isArray((response as { data?: unknown }).data)
              ? (response as { data: unknown[] }).data
              : []
        ).filter((item): item is CategoryMode => {
          return (
            typeof item === "object" &&
            item !== null &&
            typeof (item as CategoryMode).id === "string" &&
            typeof (item as CategoryMode).name === "string"
          );
        });

        setCategories(normalizedCategories);

        const hasSelectedType = normalizedCategories.some(
          (item) => item.id === selectedType,
        );

        if (!hasSelectedType) {
          const fallbackType = normalizedCategories.some(
            (item) => item.id === DEFAULT_MODE,
          )
            ? DEFAULT_MODE
            : (normalizedCategories[0]?.id ?? DEFAULT_MODE);
          updateRouteState(fallbackType, 1, true);
        }
      } catch (error) {
        if (isRequestAborted(error)) {
          return;
        }

        setCategoriesError(
          isApiHttpError(error)
            ? error.message
            : "Unable to load categories. Please retry.",
        );
      } finally {
        setCategoriesPending(false);
      }
    },
    [selectedType, updateRouteState],
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadCategories(controller.signal);

    return () => {
      controller.abort();
    };
  }, [loadCategories]);

  useEffect(() => {
    const controller = new AbortController();
    let isCurrent = true;

    setArticlesPending(true);
    setErrorMessage("");

    void apiClient
      .get<Page<Article>>(
        `/articles?type=${encodeURIComponent(selectedType)}&page=${currentPage}&perPage=${PER_PAGE}`,
        { signal: controller.signal },
      )
      .then(mapApiArticlePageToCardPage)
      .then((response) => {
        if (!isCurrent) {
          return;
        }

        const normalizedTotalPages = Math.max(response.totalPages, 1);

        if (currentPage > normalizedTotalPages) {
          updateRouteState(selectedType, normalizedTotalPages, true);
          return;
        }

        setItems(response.data);
        setTotalItems(response.totalItems);
        setTotalPages(normalizedTotalPages);
      })
      .catch((error) => {
        if (isRequestAborted(error) || !isCurrent) {
          return;
        }

        setErrorMessage(
          isApiHttpError(error)
            ? error.message
            : "Unable to load data. Please retry.",
        );
      })
      .finally(() => {
        if (isCurrent) {
          setArticlesPending(false);
        }
      });

    return () => {
      isCurrent = false;
      controller.abort();
    };
  }, [currentPage, reloadTick, selectedType, updateRouteState]);

  const categoryOptions = useMemo(() => {
    if (categories.length > 0) {
      return categories;
    }

    return [{ id: DEFAULT_MODE, name: "All" }];
  }, [categories]);

  const paginationItems = useMemo(
    () => buildPaginationItems(totalPages, currentPage),
    [currentPage, totalPages],
  );

  const isInitialLoading = articlesPending && items.length === 0;

  const shouldShowEmptyState =
    !articlesPending &&
    !categoriesError &&
    !errorMessage &&
    totalItems === 0 &&
    items.length === 0;

  const showPagination =
    !shouldShowEmptyState && !errorMessage && totalPages > 1;

  return (
    <div>
      <SectionTitle
        title="Articles"
        subtitle={`${totalItems} articles`}
        action={
          <div className="flex items-center gap-2">
            <label className="inline-flex items-center">
              <span className="sr-only">Article mode</span>
              <select
                value={selectedType}
                onChange={(event) => {
                  updateRouteState(event.target.value, 1);
                }}
                disabled={categoriesPending}
                className="h-[36px] min-w-[132px] rounded-[8px] border border-[#8ea59d] bg-white px-3 text-sm font-medium text-[#1f3533] outline-none transition focus:border-[var(--layout-button)] focus:ring-2 focus:ring-[var(--layout-button)]/20 disabled:cursor-not-allowed disabled:opacity-70"
                aria-label="Article filter"
              >
                {categoryOptions.map((category) => (
                  <option key={category.id} value={category.id}>
                    {toCategoryLabel(category)}
                  </option>
                ))}
              </select>
            </label>
            {categoriesError ? (
              <button
                type="button"
                onClick={() => {
                  void loadCategories();
                }}
                className="inline-flex h-[36px] items-center justify-center rounded-[8px] border border-[#8ea59d] px-3 text-xs font-semibold text-[#1f3533]"
              >
                Retry
              </button>
            ) : null}
          </div>
        }
      />

      {categoriesError ? (
        <p className="mb-4 text-sm font-medium text-[hsl(var(--destructive))]">
          {categoriesError}
        </p>
      ) : null}

      {isInitialLoading ? (
        <p className="text-sm text-[hsl(var(--muted-foreground))]">Loading…</p>
      ) : (
        <>
          {shouldShowEmptyState ? (
            <div className="w-full max-w-[560px]">
              <EmptyStateCard
                title="Nothing found."
                description="Be the first, who create an article"
                actionLabel="Create an article"
                actionTo="/create"
              />
            </div>
          ) : (
            <ArticlesList items={items} />
          )}

          {errorMessage ? (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 min-[1440px]:justify-start">
              <p className="text-sm font-medium text-[hsl(var(--destructive))]">
                {errorMessage}
              </p>
              <button
                type="button"
                onClick={() => {
                  setReloadTick((current) => current + 1);
                }}
                className="inline-flex h-9 items-center justify-center rounded-full border border-[#8ea59d] px-4 text-sm font-semibold text-[#1f3533]"
              >
                Retry
              </button>
            </div>
          ) : null}

          {showPagination ? (
            <nav
              aria-label="Articles pagination"
              className="mt-8 flex flex-wrap items-center justify-center gap-2 min-[768px]:mt-10"
            >
              <button
                type="button"
                onClick={() => updateRouteState(selectedType, currentPage - 1)}
                disabled={articlesPending || currentPage <= 1}
                aria-label="Previous page"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#8ea59d] text-sm font-bold text-[#1f3533] transition hover:bg-[#e2eee8] disabled:cursor-not-allowed disabled:opacity-50 min-[768px]:h-9 min-[768px]:w-9"
              >
                ←
              </button>

              {paginationItems.map((item, index) => {
                if (item === "ellipsis") {
                  return (
                    <span
                      key={`ellipsis-${index}`}
                      className="inline-flex h-8 min-w-[24px] items-center justify-center text-sm font-semibold text-[#1f3533] min-[768px]:h-9"
                    >
                      …
                    </span>
                  );
                }

                const isActive = item === currentPage;

                return (
                  <button
                    key={`page-${item}`}
                    type="button"
                    onClick={() => updateRouteState(selectedType, item)}
                    disabled={articlesPending || isActive}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full border text-sm font-semibold transition min-[768px]:h-9 min-[768px]:w-9 ${
                      isActive
                        ? "border-[var(--layout-button)] bg-[var(--layout-button)] text-white"
                        : "border-transparent text-[#1f3533] hover:bg-[#e2eee8]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => updateRouteState(selectedType, currentPage + 1)}
                disabled={articlesPending || currentPage >= totalPages}
                aria-label="Next page"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#8ea59d] text-sm font-bold text-[#1f3533] transition hover:bg-[#e2eee8] disabled:cursor-not-allowed disabled:opacity-50 min-[768px]:h-9 min-[768px]:w-9"
              >
                →
              </button>
            </nav>
          ) : null}
        </>
      )}
    </div>
  );
};
