import Image from "next/image";
import { Coffee } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export function EspressoSection() {
  return (
    <section className="bg-white py-14 sm:py-24">
      <Container>
        <div className="grid gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <figure className="space-y-3">
              <div className="relative aspect-[5/6] overflow-hidden rounded-[1.5rem] bg-paper sm:aspect-[4/5] sm:rounded-[1.25rem]">
                <Image
                  src="/images/tight%20espresso.png"
                  alt="Tight espresso close-up in a black cup"
                  fill
                  className="object-cover object-center"
                  sizes="(min-width: 1024px) 38vw, 100vw"
                />
              </div>
            </figure>
          </Reveal>
          <Reveal delay={0.08} className="order-1 lg:order-2">
            <div className="max-w-[31rem]">
              <SectionHeading
                eyebrow={
                  <span className="inline-flex items-center gap-2">
                    <span>The cup</span>
                    <Coffee className="h-3.5 w-3.5 text-mob-red" />
                  </span>
                }
                title="The kind of espresso people mention by name."
                body="We keep it creamy, nutty, and sweet on the finish, strong enough for the regulars and clean enough for the first cup of the day."
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
