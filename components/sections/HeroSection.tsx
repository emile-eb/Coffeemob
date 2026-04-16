import Image from "next/image";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

export function HeroSection() {
  return (
    <section className="bg-mob-black">
      <div className="relative isolate min-h-[34rem] overflow-hidden sm:min-h-[calc(100svh-76px)]">
        <Image
          src="/images/hero%20image.png"
          alt="Coffee Mob cafe interior"
          fill
          priority
          className="object-cover object-[60%_center] sm:object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.98)_0%,rgba(10,10,10,0.82)_24%,rgba(10,10,10,0.52)_52%,rgba(10,10,10,0.24)_100%)] sm:bg-[linear-gradient(180deg,rgba(10,10,10,0.78)_0%,rgba(10,10,10,0.52)_36%,rgba(10,10,10,0.28)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.06),rgba(10,10,10,0.14))] sm:hidden" />

        <Container className="relative flex min-h-[34rem] items-start pt-12 sm:min-h-[calc(100svh-76px)] sm:items-end sm:py-16 lg:py-20">
          <Reveal className="w-full max-w-none sm:max-w-[52rem]">
            <div className="w-full max-w-none text-center sm:border-l-4 sm:border-mob-red sm:px-6 sm:pb-0 sm:pt-4 sm:text-left lg:max-w-[52rem] lg:px-8">
              <div className="space-y-4 sm:space-y-6">
                <div className="space-y-3 sm:space-y-5">
                  <h1 className="font-display text-[2.55rem] leading-[0.88] tracking-[-0.025em] text-paper sm:max-w-[10ch] sm:text-[4.9rem] lg:text-[6rem]">
                    <span className="block whitespace-nowrap">ROASTED IN DITMAS</span>
                    <span className="block whitespace-nowrap">POURED FOR THE</span>
                    <span className="block whitespace-nowrap">NEIGHBORHOOD</span>
                  </h1>
                  <p className="mx-auto max-w-[31rem] text-[0.94rem] leading-6 !text-paper sm:mx-0 sm:max-w-[34rem] sm:text-[1.08rem] sm:leading-8">
                    We roast in house, pull serious espresso, and keep the room ready for quick stops, regular tables, and long afternoons.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex w-full flex-col gap-2.5 sm:mt-7 sm:max-w-none sm:flex-row sm:gap-4">
                <Button href="/beans" className="w-full justify-center sm:w-auto sm:justify-start">
                  Shop Beans
                </Button>
                <Button
                  href="/visit"
                  variant="secondary"
                  className="w-full justify-center border-paper bg-paper text-mob-black shadow-none hover:border-paper hover:bg-paper hover:text-mob-black sm:w-auto sm:justify-start"
                >
                  Visit the Cafe
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
