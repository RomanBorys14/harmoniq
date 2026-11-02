import { Link } from "react-router-dom";
import { Creator } from "../../data/mockData";

type CreatorCardProps = {
  creator: Creator;
};

export const CreatorCard = ({ creator }: CreatorCardProps) => {
  return (
    <Link
      to={`/authors/${creator.id}`}
      className="card-surface block p-4 transition-transform hover:-translate-y-0.5"
    >
      <div className="flex items-center gap-4">
        <img
          src={creator.avatar}
          alt={creator.name}
          className="h-16 w-16 rounded-full object-cover"
        />
        <div>
          <h3 className="text-lg font-bold">{creator.name}</h3>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            {creator.articles} articles
          </p>
        </div>
      </div>
    </Link>
  );
};
