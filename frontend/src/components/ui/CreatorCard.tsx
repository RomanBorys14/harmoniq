import { Link } from "react-router-dom";
import {
  toCreatorCardModel,
  type CreatorCardModel,
} from "@/view-models/content";

type LegacyCompatibleCreator = {
  id: string;
  name: string;
  avatar: string;
  articles: number;
};

type CreatorCardProps = {
  creator: CreatorCardModel | LegacyCompatibleCreator;
};

const getInitial = (name: string): string =>
  name.trim().slice(0, 1).toUpperCase();

export const CreatorCard = ({ creator }: CreatorCardProps) => {
  const card = toCreatorCardModel(creator);

  return (
    <Link
      to={`/authors/${card._id}`}
      className="inline-flex w-full max-w-[164px] flex-col items-center text-center transition-transform hover:-translate-y-0.5 min-[768px]:max-w-[220px]"
    >
      {card.avatarUrl ? (
        <img
          src={card.avatarUrl}
          alt={card.name}
          className="h-[72px] w-[72px] rounded-full object-cover min-[375px]:h-[84px] min-[375px]:w-[84px] min-[768px]:h-[164px] min-[768px]:w-[164px] min-[1440px]:h-[200px] min-[1440px]:w-[200px]"
        />
      ) : (
        <span className="inline-flex h-[72px] w-[72px] items-center justify-center rounded-full border border-[hsl(var(--border))] bg-white text-[28px] font-extrabold text-[#1f3533] min-[375px]:h-[84px] min-[375px]:w-[84px] min-[375px]:text-[32px] min-[768px]:h-[164px] min-[768px]:w-[164px] min-[768px]:text-[56px] min-[1440px]:h-[200px] min-[1440px]:w-[200px] min-[1440px]:text-[66px]">
          {getInitial(card.name || "U")}
        </span>
      )}
      <h3 className="mt-2 text-base font-bold leading-tight text-[#111111] min-[375px]:text-lg min-[768px]:mt-4 min-[768px]:text-lg min-[1024px]:text-xl min-[1440px]:text-[36px]">
        {card.name}
      </h3>
    </Link>
  );
};
