import type { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary" | "wa";
  href: string;
  children: ReactNode;
  className?: string;
}

const variantStyles = {
  primary: "bg-wheat text-ink hover:bg-wheat/90",
  secondary: "border border-forest bg-white text-ink hover:bg-forest/5",
  wa: "bg-pine text-white hover:bg-pine/90",
} as const;

export default function Button({
  variant = "primary",
  href,
  children,
  className = "",
}: ButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${variantStyles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
