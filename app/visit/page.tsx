import type { Metadata } from "next";
import { Clock3, Coffee, MapPin, ShoppingBag } from "lucide-react";
import { PageIntro } from "@/components/layout/PageIntro";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { InfoItem } from "@/components/ui/InfoItem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Visit",
  description: "Visit us in Ditmas, Brooklyn."
};

export default function VisitPage() {
  return (
    <>
      <PageIntro
        eyebrow="Visit"
        title="Visit Coffee Mob"
        body="We are a few steps from the train, good for a quick cup, a slow morning, or grabbing beans on the way home."
      />

      <section className="bg-paper py-8 sm:py-14">
        <Container>
          <div className="grid gap-7 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="border-t border-espresso/10 pt-5 sm:rounded-[1.5rem] sm:bg-cream sm:p-8 sm:pt-7">
              <SectionHeading
                eyebrow="Neighborhood note"
                title="Ditmas, Brooklyn."
                body="We want the site to read the way the shop feels in person: local, grounded, and easy to find when you need a good cup or a fresh bag."
              />
              <div className="mt-7 grid gap-5">
                <InfoItem icon={<MapPin className="h-4 w-4" />} title="Address" body={siteConfig.address} />
                <InfoItem icon={<Clock3 className="h-4 w-4" />} title="Hours" body={siteConfig.hours} />
              </div>
            </div>
            <ImagePlaceholder
              label="Map module placeholder for Coffee Mob location"
              ratio="map"
              caption="Replace with an embedded map or static location image."
            />
          </div>
        </Container>
      </section>

      <section className="bg-cream py-14 sm:py-24">
        <Container>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-[1.2rem] border border-border-warm bg-paper p-5 sm:rounded-[1.4rem] sm:p-6">
              <InfoItem
                icon={<Coffee className="h-4 w-4" />}
                title="Seating"
                body="Sit inside, take the sidewalk, work for a while, or meet someone for a second cup."
              />
            </div>
            <div className="rounded-[1.2rem] border border-border-warm bg-paper p-5 sm:rounded-[1.4rem] sm:p-6">
              <InfoItem
                icon={<ShoppingBag className="h-4 w-4" />}
                title="Take home"
                body="Our whole bean bags are available in the shop."
              />
            </div>
            <div className="rounded-[1.2rem] border border-border-warm bg-paper p-5 sm:rounded-[1.4rem] sm:p-6">
              <InfoItem
                icon={<MapPin className="h-4 w-4" />}
                title="Transit"
                body="We are built for drop-ins, routines, and on-the-way-home coffee."
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-14 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Quick FAQ" title="Practical details, kept simple." />
          <div className="mt-8 grid gap-3 sm:mt-10 sm:gap-4">
            {[
              {
                question: "Can I work from the cafe?",
                answer: "Yes. We set up the room to support lingering, solo work, and neighborhood catch-ups."
              },
              {
                question: "Is there outdoor seating?",
                answer: "Yes. Outdoor seating is part of our day-to-day rhythm."
              },
              {
                question: "Can I buy beans in person?",
                answer: "Yes. Our house-roasted whole bean bags are available to take home."
              }
            ].map((item) => (
              <div key={item.question} className="rounded-[1.15rem] border border-border-warm bg-cream p-5 sm:rounded-[1.25rem] sm:p-6">
                <h3 className="text-lg font-semibold text-espresso">{item.question}</h3>
                <p className="mt-3 max-w-reading text-sm leading-7 text-charcoal/76">{item.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <Button href="/beans">Shop Beans</Button>
            <Button href="/cafe" variant="secondary">
              See the Cafe
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
