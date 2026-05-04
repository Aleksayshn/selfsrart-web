import { Container } from "@/src/shared/ui/container";

const links = [
  { href: "#privacy", label: "Privacy" },
  { href: "#terms", label: "Terms" },
  { href: "#sources", label: "Sources" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 py-10 text-white">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-base font-semibold">SelfStart Ireland © 2026</p>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
              SelfStart provides structured information and workflow guidance. It does
              not replace an accountant, solicitor, or tax adviser.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
            {links.map((link) => (
              <a
                className="min-h-11 rounded-lg py-3 text-sm font-medium text-slate-200 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300"
                href={link.href}
                key={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
