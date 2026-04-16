import { ArrowUpRight, Clock3, Coffee, MapPin, ShoppingBag } from "lucide-react";
import { visitInfo } from "@/data/site";
import { Container } from "../ui/Container";
import { InfoItem } from "../ui/InfoItem";

const iconMap = {
  MapPin,
  Clock3,
  Coffee,
  ShoppingBag
};

export function VisitStrip() {
  return (
    <section className="border-y border-espresso/12 bg-white">
      <Container className="py-12 sm:py-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div className="space-y-6">
            <div className="max-w-[27rem] space-y-4">
              <div className="flex items-center gap-2">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-charcoal/52">
                  Plan your visit
                </p>
                <MapPin className="h-3.5 w-3.5 text-mob-red" />
              </div>
              <div className="space-y-3">
                <h2 className="font-display text-[2rem] leading-[0.9] tracking-[0] text-espresso sm:text-[2.5rem]">
                  Good for a quick cup, a slow morning, or grabbing beans on the way home.
                </h2>
                <p className="text-[0.98rem] leading-7 text-charcoal/72">
                  Come through for espresso, stay for the room, or grab a bag on your way back through Ditmas.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {visitInfo.map((item) => {
                const Icon = iconMap[item.icon as keyof typeof iconMap];

                return (
                  <div
                    key={item.title}
                    className="rounded-[0.7rem] border border-espresso/10 bg-[#faf8f4] px-4 py-4 transition duration-200"
                  >
                    <InfoItem
                      icon={<Icon className="h-4 w-4" />}
                      title={item.title}
                      body={item.body}
                      iconClassName="border-mob-red bg-mob-red text-paper"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden rounded-[0.9rem] border border-espresso/12 bg-white">
            <div className="flex items-end justify-between gap-4 border-b border-espresso/12 px-4 py-4 sm:px-5">
              <div className="space-y-1">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-charcoal/48">
                  Location
                </p>
                <p className="text-[1rem] leading-6 text-espresso">
                  Find us in Ditmas, Brooklyn
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Coffee%20Mob"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-mob-red transition hover:text-espresso"
              >
                Open map
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6055.456342735574!2d-73.96491932348502!3d40.635876342271594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25b34fe14bea5%3A0x7da3466b80830b15!2sCoffee%20Mob!5e0!3m2!1sen!2sus!4v1776254707736!5m2!1sen!2sus"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[21rem] w-full sm:h-[25rem]"
              title="Coffee Mob map"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
