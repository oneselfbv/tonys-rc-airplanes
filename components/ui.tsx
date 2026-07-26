import React from "react";
import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
  disabled?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-btn font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-700 disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<string, string> = {
  primary: "bg-brand-orange text-white hover:bg-brand-orange700",
  secondary: "bg-white text-navy-900 border border-navy-900 hover:bg-blue-100",
  ghost: "bg-transparent text-navy-900 hover:bg-blue-100",
  dark: "bg-navy-900 text-white hover:bg-navy-800",
};
const sizes: Record<string, string> = {
  sm: "text-sm px-3 py-2 min-h-[40px]",
  md: "text-[15px] px-5 py-2.5 min-h-[44px]",
  lg: "text-base px-6 py-3 min-h-[48px]",
};

export function Button({
  children, href, onClick, variant = "primary", size = "md", className = "", type = "button", ariaLabel, disabled,
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (href) return <Link href={href} className={cls} aria-label={ariaLabel}>{children}</Link>;
  return (
    <button type={type} onClick={onClick} className={cls} aria-label={ariaLabel} disabled={disabled}>
      {children}
    </button>
  );
}

export function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${className}`}>
      {children}
    </span>
  );
}

export function SectionTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`font-head text-2xl font-bold text-ink ${className}`}>{children}</h2>;
}

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-card border border-dashed border-line bg-surface-soft p-10 text-center">
      <p className="font-head text-lg font-semibold text-ink">{title}</p>
      {description && <p className="mx-auto mt-1 max-w-md text-sm text-ink-soft">{description}</p>}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}
