import { Link } from "react-router-dom";
import { Article } from "../../data/mockData";

type ArticleCardProps = {
  article: Article;
  onSave?: () => void;
};

export const ArticleCard = ({ article, onSave }: ArticleCardProps) => {
  return (
    <article className="card-surface overflow-hidden">
      <img
        src={article.image}
        alt={article.title}
        className="h-52 w-full object-cover"
      />
      <div className="space-y-3 p-5">
        <p className="text-sm font-semibold text-[hsl(var(--muted-foreground))]">
          {article.author}
        </p>
        <h3 className="text-xl font-extrabold leading-tight">
          {article.title}
        </h3>
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          {article.description}
        </p>
        <div className="flex items-center gap-2 pt-1">
          <Link
            to={`/articles/${article.id}`}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-full border border-[#6f8f87] bg-transparent text-sm font-semibold text-[#1f3533] transition-colors hover:bg-[#e9f1ed]"
          >
            Learn more
          </Link>
          <button
            type="button"
            onClick={onSave}
            aria-label="Save article"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#6f8f87] text-[#1f3533] transition-colors hover:bg-[#e9f1ed]"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 4.5h12a1 1 0 0 1 1 1V21l-7-4-7 4V5.5a1 1 0 0 1 1-1Z" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};
