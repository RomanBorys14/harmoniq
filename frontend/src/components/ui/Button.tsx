import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router-dom";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline";
  isPending?: boolean;
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[hsl(var(--primary))] text-white border-transparent hover:bg-[hsl(154,24%,40%)]",
  ghost:
    "bg-transparent text-[hsl(var(--foreground))] border-transparent hover:bg-[hsl(var(--muted))]",
  outline:
    "bg-transparent text-[hsl(var(--foreground))] border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      className = "",
      isPending = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        {...props}
        disabled={disabled || isPending}
        aria-busy={isPending}
        className={`inline-flex h-11 items-center justify-center gap-2 rounded-full border px-6 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variantClasses[variant]} ${className}`}
      >
        {isPending ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        <span>{children}</span>
      </button>
    );
  },
);

Button.displayName = "Button";

type LinkButtonProps = {
  to: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "outline";
  className?: string;
};

export const LinkButton = ({
  to,
  children,
  variant = "primary",
  className = "",
}: LinkButtonProps) => {
  return (
    <Link
      to={to}
      className={`inline-flex h-11 items-center justify-center rounded-full border px-6 text-sm font-bold transition-colors ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
};
