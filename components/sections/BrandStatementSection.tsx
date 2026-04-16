import Image from "next/image";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

const facts = [
  "Roasted in house",
  "Espresso-forward coffee program",
  "Space to sit, work, or stay awhile",
  "Beans to bring home"
];

export function BrandStatementSection() {
  return (
    <section className="bg-paper py-14 sm:py-24">
      <Container>
        <div className="grid gap-8 border-t border-espresso/10 pt-8 sm:gap-10 sm:pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pt-14">
          <Reveal>
            <SectionHeading
              eyebrow="The shop"
              title="A neighborhood shop with roast-house standards."
              body="We keep the room relaxed, the music intentional, and the coffee serious from bean to cup. Local should still have standards."
            />
          </Reveal>
          <Reveal delay={0.08} className="grid gap-6 sm:grid-cols-[0.85fr_1.15fr] lg:grid-cols-1">
            <figure className="order-first sm:order-last">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-cream sm:aspect-[16/10] sm:rounded-[1.25rem]">
                <Image
                  src="/images/Shelfofcoffeemobbeans.png"
                  alt="Shelf of Coffee Mob bean bags"
                  fill
                  className="object-cover object-[52%_center]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
            </figure>
            <div className="grid gap-3 border-t border-espresso/8 pt-4 text-[0.92rem] leading-6 text-charcoal/74 sm:pt-1">
              {facts.map((fact, index) => (
                <div key={fact} className="flex items-baseline gap-3 border-b border-espresso/8 pb-3">
                  <span className="text-[0.72rem] uppercase tracking-[0.18em] text-charcoal/40">
                    0{index + 1}
                  </span>
                  <span>{fact}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
