import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { allBeans, beanFaq, brewGuide, featuredBeans } from "@/data/beans";

export const metadata: Metadata = {
  title: "Beans",
  description: "House-roasted beans from our shop in Ditmas, Brooklyn."
};

export default function BeansPage() {
  return (
    <>
      <PageIntro
        eyebrow="House-roasted beans"
        title="Coffee Mob, by the bag."
        body="We roast whole beans in house in Ditmas and pack them for daily brewing at home."
      />

      <section className="bg-paper pb-6 sm:pb-8">
        <Container>
          <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal>
              <SectionHeading
                eyebrow="From the roaster"
                title="Built for home brewing, not just the shelf."
                body="We want the bean page to carry the tone of the cafe: grounded, specific, and useful. The product structure is ready for future commerce wiring without pretending checkout exists today."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="border-t border-espresso/10 pt-5 sm:rounded-[1.5rem] sm:border sm:border-border-warm sm:bg-cream sm:p-8 sm:pt-7">
                <p className="text-[0.96rem] leading-7 text-charcoal/76">
                  Future commerce integrations can attach inventory, grind options, roast dates, pickup, shipping, and product detail routes to this structure without redesigning the page.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-10 sm:py-12">
        <Container>
          <div className="grid gap-5 lg:grid-cols-3">
            {featuredBeans.map((product, index) => (
              <Reveal key={product.slug} delay={index * 0.06}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream py-14 sm:py-24">
        <Container>
          <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Full lineup"
              title="A first-pass product grid with room to grow."
              body="Six placeholder coffees, consistent metadata, and a layout ready for product pages, stock status, and ordering hooks."
            />
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {allBeans.map((product, index) => (
              <Reveal key={product.slug} delay={index * 0.04}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-14 sm:py-24">
        <Container>
          <div className="grid gap-7 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                eyebrow="Roasting note"
                title="Roasted with the cafe in mind."
                body="We are not chasing novelty for its own sake. We select and roast coffees that work across espresso service, slower home brewing, and the kind of daily cup people actually come back for."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="border-t border-espresso/10 pt-5 sm:rounded-[1.5rem] sm:border sm:border-border-warm sm:bg-cream sm:p-8 sm:pt-7">
                <p className="text-[0.96rem] leading-7 text-charcoal/78">
                  Later, this section can hold sourcing notes, roast philosophy, origin details, or a short explanation of how the house blends are dialed for the bar.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-14 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Best for" title="A simple brew guide for choosing the right bag." />
          <div className="mt-8 grid gap-5 lg:grid-cols-3 sm:mt-10">
            {brewGuide.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="rounded-[1.2rem] border border-border-warm bg-cream p-5 sm:rounded-[1.4rem] sm:p-6">
                  <h3 className="font-display text-[1.5rem] text-espresso">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-charcoal/76">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream py-14 sm:py-24">
        <Container>
          <SectionHeading eyebrow="FAQ" title="A few things people will ask." />
          <div className="mt-8 grid gap-3 sm:mt-10 sm:gap-4">
            {beanFaq.map((item, index) => (
              <Reveal key={item.question} delay={index * 0.04}>
                <div className="rounded-[1.15rem] border border-border-warm bg-paper p-5 sm:rounded-[1.25rem] sm:p-6">
                  <h3 className="text-lg font-semibold text-espresso">{item.question}</h3>
                  <p className="mt-3 max-w-reading text-sm leading-7 text-charcoal/76">{item.answer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-14 sm:py-24">
        <Container>
          <Divider className="mb-8" />
          <div className="flex flex-col gap-6 border-t border-espresso/10 pt-6 sm:rounded-[1.6rem] sm:bg-cream sm:p-10 sm:pt-10">
            <div className="max-w-reading">
              <h2 className="font-display text-[2rem] leading-tight text-espresso sm:text-[2.6rem]">
                Want the cafe version first?
              </h2>
              <p className="mt-3 text-[1rem] leading-7 text-charcoal/76">
                Stop in for espresso, then figure out which bag should leave with you.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button href="/visit">Visit the Cafe</Button>
              <Button href="/about" variant="secondary">
                About the Roaster
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
