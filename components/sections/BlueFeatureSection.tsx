import Image from "next/image";
import { ArrowUpRight, MoonStar } from "lucide-react";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { Eyebrow } from "../ui/Eyebrow";
import { Reveal } from "../ui/Reveal";

export function BlueFeatureSection() {
  return (
    <section className="bg-mob-black py-14 text-paper sm:py-24">
      <Container>
        <div>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-14">
            <Reveal className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MoonStar className="h-3.5 w-3.5 text-mob-red" />
                  <Eyebrow className="text-paper/78">After the cup</Eyebrow>
                </div>

                <div className="space-y-4">
                  <h2 className="max-w-none font-display text-[2.4rem] leading-[0.86] tracking-[0] text-paper sm:max-w-[11ch] sm:text-[3.2rem] lg:text-[3.9rem]">
                    Coffee with a point of view.
                  </h2>
                  <p className="max-w-[27rem] text-[1rem] leading-7 text-paper/74 sm:text-[1.06rem] sm:leading-8">
                    We care about what happens around the cup too: the beans on the shelf, the music in the room, and the kind of atmosphere people want to come back to.
                  </p>
                </div>
              </div>

              <div className="space-y-4 border-t border-paper/10 pt-5">
                <p className="max-w-[24rem] text-[0.82rem] uppercase tracking-[0.18em] text-paper/46">
                  We pour the coffee. We set the tone. The neighborhood does the rest.
                </p>
                <div>
                  <Button
                    href="/about"
                    variant="secondary"
                    className="w-full border-paper/18 bg-transparent text-paper shadow-none hover:border-paper hover:bg-paper hover:text-mob-black sm:w-auto"
                  >
                    About Coffee Mob
                  </Button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <figure className="relative overflow-hidden rounded-[0.95rem] border border-paper/10">
                <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(10,10,10,0.12),rgba(10,10,10,0.18)_28%,rgba(10,10,10,0.54)_100%)]" />
                <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/10] lg:aspect-[5/4]">
                  <Image
                    src="/images/blue%20bar.png"
                    alt="Blue bar interior at Coffee Mob"
                    fill
                    className="object-cover object-[58%_center]"
                    sizes="(min-width: 1024px) 54vw, 100vw"
                  />
                </div>

                <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 px-4 pb-4 sm:px-5 sm:pb-5">
                  <div className="space-y-1">
                    <p className="text-[0.72rem] uppercase tracking-[0.18em] text-paper/58">
                      Evening side
                    </p>
                    <p className="max-w-[15rem] text-[0.96rem] leading-6 text-paper/84">
                      After the first cup, the room gets darker, richer, and easier to settle into.
                    </p>
                  </div>
                  <span className="hidden rounded-full border border-paper/16 bg-paper/8 p-2.5 text-paper sm:inline-flex">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </figure>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
