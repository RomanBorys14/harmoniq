import { Link } from "react-router-dom";
import {
  toArticleCardModel,
  type ArticleCardModel,
} from "@/view-models/content";
import { ButtonAddToBookmarks } from "@/components/ui/ButtonAddToBookmarks";

type LegacyCompatibleArticle = {
  id: string;
  title: string;
  description: string;
  author: string;
  image: string;
};

export type ArticleCardInput = ArticleCardModel | LegacyCompatibleArticle;

type ArticleCardProps = {
  article: ArticleCardInput;
};

export const ArticleCard = ({ article }: ArticleCardProps) => {
  const card = toArticleCardModel(article);

  return (
    <article className="flex h-full min-h-[360px] flex-col rounded-[24px] border border-[#9cb3ab] bg-[#d9e8e1] p-3 min-[768px]:min-h-[420px] min-[1440px]:min-h-[492px]">
      <img
        src={card.imageUrl}
        alt={card.title}
        className="h-[178px] w-full rounded-[18px] object-cover min-[375px]:h-[196px] min-[1440px]:h-[236px]"
      />

      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-xs font-semibold leading-none text-[#1f3533] min-[768px]:text-sm">
          {card.ownerName}
        </p>
        <h3 className="mt-2 line-clamp-3 text-[26px] font-extrabold leading-[1.05] tracking-[-0.02em] text-[#070721] min-[375px]:text-[28px] min-[768px]:text-xl min-[1024px]:text-2xl min-[1280px]:text-[28px] min-[1440px]:text-[44px]">
          {card.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-[1.35] text-[#223834] min-[1440px]:text-base">
          {card.excerpt}
        </p>

        <div className="mt-auto flex items-center gap-2 pt-4">
          <Link
            to={`/articles/${card._id}`}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-full border border-[#6f8f87] bg-transparent px-4 text-[15px] font-bold text-[#1f3533] transition-colors hover:bg-[#e9f1ed]"
          >
            Learn more
          </Link>
          <ButtonAddToBookmarks articleId={card._id} variant="icon" />
        </div>
      </div>
    </article>
  );
};
