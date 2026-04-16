import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Cafe",
  description: "Inside our Coffee Mob cafe experience."
};

export default function CafePage() {
  return (
    <>
      <PageIntro
        eyebrow="The cafe"
        title="Coffee first. A room to stay in."
        body="We serve espresso, pastries, neighborhood energy, and a space that works for quick stops and longer stretches alike."
      />

      <section className="bg-paper py-8 sm:py-14">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <ImagePlaceholder label="Espresso setup and dark cup on the bar" ratio="hero" />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="border-t border-espresso/10 pt-5 sm:rounded-[1.5rem] sm:bg-cream sm:p-8 sm:pt-7">
                <SectionHeading
                  eyebrow="Drinks"
                  title="Serious espresso, comfortable repeats."
                  body="We start with espresso and build from there: flat whites, cappuccinos, oat milk lattes, drip, and slower cups for people who want to sit with them."
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-14 sm:py-24">
        <Container>
          <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <Reveal>
              <SectionHeading
                eyebrow="Food"
                title="Pastries and light food that match the pace of the room."
                body="We keep the counter easy, familiar, and worth ordering with coffee: bagels, pastries, and the kind of food that fits the day."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <ImagePlaceholder label="Pastry case and counter detail" ratio="hero" />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-14 sm:py-24">
        <Container>
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <ImagePlaceholder label="Interior tables with daylight across wood surfaces" ratio="landscape" />
            </Reveal>
            <div className="grid gap-5">
              <Reveal delay={0.05}>
                <ImagePlaceholder label="Outdoor seating and storefront" ratio="landscape" />
              </Reveal>
              <Reveal delay={0.1}>
                <div className="border-t border-espresso/10 pt-5 sm:rounded-[1.5rem] sm:border sm:border-border-warm sm:bg-cream sm:p-8 sm:pt-7">
                  <SectionHeading
                    eyebrow="Room and seating"
                    title="A cafe that can hold a few different kinds of day."
                    body="We make space for indoor seats, outdoor tables, solo work, and catch-ups without letting the room feel transactional."
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-night-blue py-14 text-paper sm:py-24">
        <Container>
          <div className="grid gap-7 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <ImagePlaceholder label="Blue bar area with wallpaper and moodier lighting" ratio="landscape" dark />
            </Reveal>
            <Reveal delay={0.08}>
              <SectionHeading
                eyebrow="Music and events"
                title="Neighborhood energy with a point of view."
                body="Music matters here. Over time this section can hold weekend programming, listening nights, guest pop-ins, or anything else that gives the room a stronger identity."
                className="text-paper [&_h2]:text-paper [&_p]:text-cream/78 [&_.text-charcoal\\/70]:text-cream/70"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-14 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Gallery"
            title="A small first-pass gallery."
            body="Swap these placeholders with real photography once the image library is ready."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3 sm:mt-10">
            <Reveal>
              <ImagePlaceholder label="Espresso detail" ratio="portrait" />
            </Reveal>
            <Reveal delay={0.05}>
              <ImagePlaceholder label="Interior tables and windows" ratio="landscape" />
            </Reveal>
            <Reveal delay={0.1}>
              <ImagePlaceholder label="Exterior or outdoor seating" ratio="portrait" />
            </Reveal>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <Button href="/visit">Plan Your Visit</Button>
            <Button href="/beans" variant="secondary">
              Shop Beans
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
