import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "About our independent Ditmas coffee house and roaster."
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="Built around coffee, shaped by the neighborhood."
        body="We run an independent shop with serious coffee, a room with atmosphere, and beans roasted in house."
      />

      <section className="bg-paper py-8 sm:py-14">
        <Container>
          <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal>
              <SectionHeading
                eyebrow="The story"
                title="Independent by design."
                body="We want Coffee Mob to feel authored: not trend-chasing, not overly polished, and never generic. We are here to be a neighborhood cafe with standards, taste, and enough character to become part of someone's routine."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <ImagePlaceholder
                label="Founding image placeholder: bar, room, or owner-led moment"
                ratio="hero"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-cream py-14 sm:py-24">
        <Container>
          <div className="grid gap-7 lg:grid-cols-2">
            <Reveal>
              <ImagePlaceholder label="Roaster or coffee bag detail" ratio="portrait" />
            </Reveal>
            <Reveal delay={0.08}>
              <SectionHeading
                eyebrow="Roasting"
                title="Roasted in house, not treated like an afterthought."
                body="Roasting gives us our own voice. It ties the cafe to the bags on the shelf and makes take-home coffee feel like part of the same experience, not a separate business."
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-14 sm:py-24">
        <Container>
          <div className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <SectionHeading
                eyebrow="Neighborhood"
                title="Regulars, music, atmosphere, and local identity over trend."
                body="We want the cafe to hold more than transactions. It should feel like a real room in Ditmas, shaped by the people who come back, the music in the space, and the habits that make a neighborhood place stick."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="grid gap-5 sm:grid-cols-2">
                <ImagePlaceholder label="Front room in daylight" ratio="portrait" />
                <ImagePlaceholder label="Blue side of the room" ratio="portrait" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-14 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Gallery strip"
            title="Photography slots for the fuller brand story."
            body="These can later become real founder, roasting, cafe, and neighborhood images."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3 sm:mt-10">
            <Reveal>
              <ImagePlaceholder label="Roasting detail" ratio="portrait" />
            </Reveal>
            <Reveal delay={0.05}>
              <ImagePlaceholder label="Neighborhood street or storefront" ratio="landscape" />
            </Reveal>
            <Reveal delay={0.1}>
              <ImagePlaceholder label="Coffee bag shelf or bar detail" ratio="portrait" />
            </Reveal>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <Button href="/visit">Visit the Shop</Button>
            <Button href="/beans" variant="secondary">
              Shop Beans
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
