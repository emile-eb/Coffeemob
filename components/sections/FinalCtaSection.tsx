import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

export function FinalCtaSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <Reveal>
          <div className="border-t border-espresso/14 pt-8">
            <div className="space-y-5">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-charcoal/52">
                Closing note
              </p>
              <h2 className="max-w-none font-display text-[2.4rem] leading-[0.86] tracking-[0] text-espresso sm:max-w-[10ch] sm:text-[3.5rem]">
                Stop in for a cup. Leave with a bag.
              </h2>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/beans">Shop Beans</Button>
                <Button href="/visit" variant="secondary">
                  Get Directions
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
