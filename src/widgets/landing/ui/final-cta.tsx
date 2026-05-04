import { Container } from "@/src/shared/ui/container";
import { CTAButton } from "@/src/shared/ui/cta-button";
import { finalCta } from "../model/content";

export function FinalCTA() {
  return (
    <section className="bg-white py-12 md:py-16 lg:py-[88px]" id="get-started">
      <Container>
        <div className="rounded-2xl bg-emerald-700 px-6 py-12 text-center text-white sm:px-10 lg:px-16 lg:py-16">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Know what applies before you start.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-emerald-50 sm:text-lg">
            About 5 minutes. No tax jargon. No account needed to preview your result.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <CTAButton fullWidthOnMobile href="#get-started" variant="onTeal">
              {finalCta}
            </CTAButton>
            <CTAButton fullWidthOnMobile href="#example-result" variant="onTealSecondary">
              Preview an example result
            </CTAButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
