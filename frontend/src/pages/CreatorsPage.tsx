import { Button } from "../components/ui/Button";
import { SectionTitle } from "../components/ui/SectionTitle";
import { CreatorCard } from "../components/ui/CreatorCard";
import { mockCreators } from "../data/mockData";

export const CreatorsPage = () => {
  return (
    <div>
      <SectionTitle
        title="Authors"
        subtitle={`${mockCreators.length} creators`}
      />

      {mockCreators.length === 0 ? (
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          No creators found.
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-6">
          {mockCreators.map((creator) => (
            <li key={creator.id}>
              <CreatorCard creator={creator} />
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
