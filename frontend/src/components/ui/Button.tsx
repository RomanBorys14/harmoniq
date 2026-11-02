import { ButtonHTMLAttributes } from "react";
import { Link } from "react-router-dom";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline";
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[hsl(var(--primary))] text-white border-transparent hover:bg-[hsl(154,24%,40%)]",
  ghost:
    "bg-transparent text-[hsl(var(--foreground))] border-transparent hover:bg-[hsl(var(--muted))]",
  outline:
    "bg-transparent text-[hsl(var(--foreground))] border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))]",
};

export const Button = ({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) => {
  return (
    <button
      {...props}
      className={`inline-flex h-11 items-center justify-center rounded-full border px-6 text-sm font-bold transition-colors ${variantClasses[variant]} ${className}`}
    />
  );
};

type LinkButtonProps = {
  to: string;
  children: string;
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
