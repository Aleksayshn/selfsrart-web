import { Container } from "@/src/shared/ui/container";
import { CTAButton } from "@/src/shared/ui/cta-button";
import { primaryCta } from "../model/content";
import { Icon } from "./icon";

const navItems = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#business-types", label: "Business Types" },
  { href: "#why-selfstart", label: "Why SelfStart" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-[72px] border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container className="flex h-full items-center justify-between gap-2">
        <a
          aria-label="SelfStart Ireland home"
          className="flex min-h-11 items-center gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
          href="#top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-white sm:h-9 sm:w-9">
            <Icon className="h-5 w-5" name="briefcase" />
          </span>
          <span className="flex items-baseline gap-1.5 sm:gap-2">
            <span className="text-base font-semibold tracking-tight text-slate-950 sm:text-lg">
              SelfStart
            </span>
            <span className="text-[13px] font-semibold text-emerald-800 sm:rounded-full sm:border sm:border-emerald-200 sm:bg-emerald-50 sm:px-2 sm:py-0.5">
              Ireland
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              className="min-h-11 rounded-lg px-1 py-3 text-sm font-medium text-slate-700 transition hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <CTAButton
          className="min-w-fit whitespace-nowrap text-[13px] sm:text-sm"
          href="/onboarding"
        >
          {primaryCta}
        </CTAButton>
      </Container>
    </header>
  );
}
