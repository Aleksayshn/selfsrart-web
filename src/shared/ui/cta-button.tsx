import type { AnchorHTMLAttributes, ReactNode } from "react";

type CTAButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "onTeal" | "onTealSecondary";
  fullWidthOnMobile?: boolean;
};

const variantClasses = {
  primary:
    "bg-emerald-600 text-white shadow-sm shadow-emerald-900/10 hover:bg-emerald-700",
  secondary:
    "border border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50",
  onTeal:
    "bg-white text-emerald-800 shadow-sm shadow-emerald-950/10 hover:bg-emerald-50",
  onTealSecondary:
    "border border-emerald-200/80 bg-emerald-700 text-white hover:bg-emerald-800",
};

export function CTAButton({
  children,
  className = "",
  fullWidthOnMobile = false,
  variant = "primary",
  ...props
}: CTAButtonProps) {
  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-base font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
        fullWidthOnMobile ? "w-full sm:w-auto" : ""
      } ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
