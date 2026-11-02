import { LinkButton } from "./Button";

type EmptyStateCardProps = {
  title: string;
  description: string;
  actionLabel: string;
  actionTo: string;
};

export const EmptyStateCard = ({
  title,
  description,
  actionLabel,
  actionTo,
}: EmptyStateCardProps) => {
  return (
    <div className="card-surface w-full max-w-[560px] p-6">
      <div className="mb-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[hsl(var(--foreground))] text-xl font-bold">
        !
      </div>
      <h3 className="text-[40px] font-extrabold leading-none">{title}</h3>
      <p className="mt-3 text-lg text-[hsl(var(--muted-foreground))]">
        {description}
      </p>
      <div className="mt-10">
        <LinkButton to={actionTo} variant="outline" className="w-full">
          {actionLabel}
        </LinkButton>
      </div>
    </div>
  );
};
