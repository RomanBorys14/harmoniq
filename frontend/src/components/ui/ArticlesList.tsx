import type { Ref } from "react";
import { ArticleCard, type ArticleCardInput } from "./ArticleCard";

type ArticlesListProps = {
  items: ArticleCardInput[];
  emptyText?: string;
  listRef?: Ref<HTMLUListElement>;
};

export const ArticlesList = ({
  items,
  emptyText = "No articles found.",
  listRef,
}: ArticlesListProps) => {
  if (items.length === 0) {
    return (
      <p className="text-sm text-[hsl(var(--muted-foreground))]">{emptyText}</p>
    );
  }

  return (
    <ul
      ref={listRef}
      className="grid grid-cols-1 justify-items-center gap-6 min-[768px]:grid-cols-2 min-[1440px]:grid-cols-3"
    >
      {items.map((article, index) => {
        const key = "_id" in article ? article._id : article.id;

        return (
          <li
            key={key}
            data-article-index={index}
            className="w-full max-w-[361px] min-[768px]:max-w-[340px] min-[1440px]:max-w-[392px]"
          >
            <ArticleCard article={article} />
          </li>
        );
      })}
    </ul>
  );
};
