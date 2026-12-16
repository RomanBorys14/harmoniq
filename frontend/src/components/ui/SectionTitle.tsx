import { type ReactNode } from "react";

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
};

export const SectionTitle = ({
  title,
  subtitle,
  action,
}: SectionTitleProps) => {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-[hsl(var(--foreground))]">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
};
