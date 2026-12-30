import type { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary" | "wa";
  size?: "md" | "sm";
  href: string;
  children: ReactNode;
  className?: string;
}

const variantStyles = {
  primary: "bg-wheat text-ink hover:bg-wheat/90",
  secondary: "border border-forest bg-white text-ink hover:bg-forest/5",
  wa: "bg-pine text-white hover:bg-pine/90",
} as const;

const sizeStyles = {
  md: "px-6 py-3 text-sm",
  sm: "px-4 py-2 text-xs",
} as const;

export default function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className = "",
}: ButtonProps) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </a>
  );
}
