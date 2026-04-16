import { ArrowUpRight, Instagram } from "lucide-react";
import Link from "next/link";
import { footerLinks, siteConfig } from "@/data/site";
import { Container } from "../ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-mob-red bg-mob-black text-paper">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10">
          <div className="space-y-5 border-b border-paper/10 pb-8 sm:space-y-6 lg:pb-10">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-mob-red" />
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-paper/58">
                Coffee Mob
              </p>
            </div>
            <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-10">
              <h2 className="max-w-[11ch] font-display text-[2.5rem] leading-[0.84] tracking-[0] text-paper sm:text-[3.4rem]">
                Neighborhood coffee with its own voice.
              </h2>
              <p className="max-w-[34rem] text-[0.98rem] leading-7 text-paper/72 lg:justify-self-end">
                We roast in Ditmas, pull serious espresso, keep strong bags on the shelf, and make the room worth coming back to.
              </p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[0.95fr_0.8fr_0.85fr_1.15fr] lg:gap-12">
            <div className="space-y-4">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-paper/54">
                Visit
              </p>
              <div className="space-y-2 text-[0.95rem] leading-7 text-paper/82">
                <p>{siteConfig.address}</p>
                <p>{siteConfig.hours}</p>
                <p>{siteConfig.email}</p>
              </div>
              <Link
                href={siteConfig.instagram}
                className="inline-flex items-center gap-2 text-[0.82rem] font-semibold uppercase tracking-[0.14em] text-mob-red transition hover:text-paper"
              >
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="space-y-4">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-paper/54">
                Pages
              </p>
              <div className="grid gap-3">
                {footerLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-[0.86rem] font-medium uppercase tracking-[0.1em] text-paper/82 transition hover:text-mob-red"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-paper/54">
                Connect
              </p>
              <div className="grid gap-3 text-[0.94rem] text-paper/78">
                <Link
                  href={siteConfig.instagram}
                  className="inline-flex items-center gap-2 transition hover:text-mob-red"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Instagram</span>
                </Link>
                <p>{siteConfig.email}</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-paper/54">
                House Note
              </p>
              <p className="max-w-[30rem] text-[0.94rem] leading-7 text-paper/66">
                We built Coffee Mob around regulars, atmosphere, and coffee that feels specific to the neighborhood. The point is not polish for its own sake. The point is taste, standards, and a little staying power.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs uppercase tracking-[0.14em] text-paper/44 sm:flex-row sm:items-center sm:justify-between">
            <p>Coffee Mob, Ditmas, Brooklyn.</p>
            <p>Roasted in house. Beans available to take home.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
