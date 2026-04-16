"use client";

import { ChevronDown, Sun } from "lucide-react";
import { useState } from "react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

const bullets = [
  {
    title: "Outdoor tables",
    body: "We keep the sidewalk part of the shop, so quick neighborhood stops still feel connected to the street."
  },
  {
    title: "Indoor seating",
    body: "Inside, we make room for longer hangs, second cups, and a little more atmosphere."
  },
  {
    title: "Good for solo work",
    body: "We leave space for laptop time and slower mornings without turning the room into a generic work cafe."
  },
  {
    title: "Good for catching up",
    body: "We built it for meeting up, settling in, and making the place part of a weekly routine."
  }
];

export function SpaceSection() {
  const [openItem, setOpenItem] = useState<number | null>(null);

  return (
    <section className="bg-white py-14 sm:py-24">
      <Container>
        <Reveal>
          <div className="border-t border-espresso/10 pt-5">
            <SectionHeading
              eyebrow={
                <span className="inline-flex items-center gap-2">
                  <span>The space</span>
                  <Sun className="h-3.5 w-3.5 text-mob-red" />
                </span>
              }
              title="Bright by day, full of character all the way through."
              body="We like a room that can hold more than one mood: quiet and sunlit in the morning, social and a little louder when the day starts to move."
            />
            <div className="mt-6 grid gap-2 sm:mt-8 sm:border-t sm:border-border-warm sm:pt-6">
              {bullets.map((bullet, index) => {
                const isOpen = openItem === index;

                return (
                  <div
                    key={bullet.title}
                    className={`rounded-[0.45rem] border transition duration-200 ${
                      isOpen ? "border-espresso/18 bg-warm-concrete/32" : "border-espresso/10 bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenItem((current) => (current === index ? null : index))}
                      className="flex min-h-12 w-full items-center justify-between gap-4 px-4 text-left"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[0.72rem] uppercase tracking-[0.18em] text-charcoal/40">
                          0{index + 1}
                        </span>
                        <span className="text-[0.92rem] text-charcoal/72">{bullet.title}</span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 text-charcoal/56 transition duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-200 ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-4 pb-4 pl-12 text-[0.92rem] leading-7 text-charcoal/66">
                          {bullet.body}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
