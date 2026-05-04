import type { AnchorHTMLAttributes, ReactNode } from "react";

type CTAButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "onTeal" | "onTealSecondary";
  fullWidthOnMobile?: boolean;
};

const variantClasses = {
  primary:
    "bg-emerald-600 text-white shadow-sm shadow-emerald-900/10 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-900/15 active:translate-y-0 active:shadow-sm",
  secondary:
    "border border-slate-300 bg-white text-slate-900 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 hover:shadow-md hover:shadow-slate-200/80 active:translate-y-0 active:shadow-none",
  onTeal:
    "bg-white text-emerald-800 shadow-sm shadow-emerald-950/10 hover:-translate-y-0.5 hover:bg-emerald-50 hover:shadow-lg hover:shadow-emerald-950/20 active:translate-y-0 active:shadow-sm",
  onTealSecondary:
    "border border-emerald-200/80 bg-emerald-700 text-white hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-lg hover:shadow-emerald-950/15 active:translate-y-0 active:shadow-none",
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
      className={`inline-flex min-h-11 items-center justify-center rounded-xl px-4 py-3 text-base font-semibold transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 motion-reduce:transform-none sm:px-5 ${
        fullWidthOnMobile ? "w-full sm:w-auto" : ""
      } ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
