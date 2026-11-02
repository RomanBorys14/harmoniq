import { useMemo, useState } from "react";
import { ArticleCard } from "../components/ui/ArticleCard";
import { Button } from "../components/ui/Button";
import { SectionTitle } from "../components/ui/SectionTitle";
import { mockArticles } from "../data/mockData";

type Filter = "all" | "popular";

export const ArticlesPage = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const [saveError, setSaveError] = useState("");

  const filtered = useMemo(() => {
    if (filter === "popular") {
      return mockArticles.filter((item) => item.popular);
    }

    return mockArticles;
  }, [filter]);

  const handleSave = () => {
    const hasToken = Boolean(localStorage.getItem("harmoniq_token"));
    if (!hasToken) {
      setSaveError(
        "Error while saving. Please login or register to use bookmarks.",
      );
      return;
    }

    setSaveError("");
  };

  return (
    <div>
      <SectionTitle
        title="Articles"
        subtitle={`${filtered.length} articles`}
        action={
          <div className="inline-flex rounded-full border border-[hsl(var(--border))] p-1">
            <button
              type="button"
              onClick={() => setFilter("popular")}
              className={`rounded-full px-4 py-2 text-sm font-bold ${
                filter === "popular"
                  ? "bg-[hsl(var(--primary))] text-white"
                  : "text-[hsl(var(--muted-foreground))]"
              }`}
            >
              Popular
            </button>
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`rounded-full px-4 py-2 text-sm font-bold ${
                filter === "all"
                  ? "bg-[hsl(var(--primary))] text-white"
                  : "text-[hsl(var(--muted-foreground))]"
              }`}
            >
              All
            </button>
          </div>
        }
      />

      {saveError ? (
        <div className="mb-6 rounded-2xl border border-[hsl(var(--destructive))] bg-white px-5 py-4 text-sm text-[hsl(var(--destructive))]">
          {saveError}
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          No articles found.
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-6">
          {filtered.map((article) => (
            <li key={article.id}>
              <ArticleCard article={article} onSave={handleSave} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-10 flex justify-center">
        <Button variant="outline">Load more</Button>
      </div>
    </div>
  );
};
