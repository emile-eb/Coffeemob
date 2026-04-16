"use client";

import { Check, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { featuredBeans } from "@/data/beans";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

function CoffeeBeanIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-3.5 w-3.5 text-mob-red"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3c-4.4 0-7 3.7-7 8.2S7.8 21 12 21s7-4.3 7-9.8S16.4 3 12 3Z" />
      <path d="M11.2 4.5c1.7 2 .6 4.1-.4 5.8-1.2 2-.9 4 .7 6.2 1 1.4 1.2 2.7.8 4" />
    </svg>
  );
}

const quantityOptions = Array.from({ length: 10 }, (_, index) => index + 1);

export function FeaturedBeansSection() {
  const [leadBean] = featuredBeans;
  const [quantity, setQuantity] = useState("1");
  const [added, setAdded] = useState(false);
  const [quantityOpen, setQuantityOpen] = useState(false);
  const [openMeta, setOpenMeta] = useState<"notes" | "bestFor" | "roastSize" | null>(null);
  const quantityRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (!quantityRef.current?.contains(event.target as Node)) {
        setQuantityOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleAddToCart = () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <section className="bg-white py-14 sm:py-24">
      <Container>
        <div className="max-w-[34rem]">
          <Reveal>
            <SectionHeading
              eyebrow={
                <span className="inline-flex items-center gap-2">
                  <span>From the roaster</span>
                  <CoffeeBeanIcon />
                </span>
              }
              title="Take Coffee Mob home."
              body="We roast small batches for the bar and for your kitchen: espresso, pour-over, drip, or whatever gets you through the week."
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-4">
            <Button href="/beans" variant="text-link" withArrow>
              Shop all beans
            </Button>
          </Reveal>
        </div>

        <div className="mt-10 sm:mt-12">
          <Reveal>
            <article className="grid gap-8 lg:grid-cols-[1.22fr_1fr] lg:items-start lg:gap-12">
              <div className="relative overflow-hidden rounded-[0.8rem] bg-[#f7f4ef] px-5 py-8 sm:px-8 sm:py-10">
                <div className="relative mx-auto aspect-[3/4] w-full max-w-[19rem]">
                  <Image
                    src="/images/CoffeeBag.png"
                    alt={leadBean.imageLabel}
                    fill
                    className="object-contain"
                    sizes="(min-width: 1024px) 42vw, 100vw"
                  />
                </div>
              </div>

              <div className="max-w-[34rem]">
                <div className="space-y-6">
                  <div className="space-y-4">
                    <span className="inline-flex rounded-[0.35rem] bg-mob-red px-3 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-paper">
                      Featured bag
                    </span>

                    <div className="grid gap-3 border-b border-espresso/12 pb-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                      <h3 className="font-display text-[2.15rem] leading-[0.88] tracking-[0] text-espresso sm:text-[2.8rem]">
                        {leadBean.name}
                      </h3>
                      <p className="text-[1.2rem] font-semibold text-espresso sm:text-right">
                        {leadBean.price}
                      </p>
                    </div>

                    <p className="max-w-[28rem] text-[1rem] font-medium leading-7 text-charcoal/76">
                      {leadBean.descriptor}
                    </p>
                  </div>

                  <dl className="grid gap-2 border-b border-espresso/12 pb-6">
                    {[
                      { key: "notes", label: "Notes", value: leadBean.notes },
                      { key: "bestFor", label: "Best for", value: leadBean.bestFor },
                      {
                        key: "roastSize",
                        label: "Roast / Size",
                        value: `${leadBean.roastLevel} / ${leadBean.size}`
                      }
                    ].map((item) => {
                      const isOpen = openMeta === item.key;

                      return (
                        <div
                          key={item.key}
                          className={`rounded-[0.45rem] border transition duration-200 ${
                            isOpen
                              ? "border-espresso/18 bg-warm-concrete/32"
                              : "border-espresso/10 bg-white"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setOpenMeta((current) =>
                                current === item.key ? null : (item.key as "notes" | "bestFor" | "roastSize")
                              )
                            }
                            className="flex min-h-12 w-full items-center justify-between gap-4 px-4 text-left"
                            aria-expanded={isOpen}
                          >
                            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-charcoal/58">
                              {item.label}
                            </span>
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
                              <dd className="m-0 px-4 pb-4 text-[0.96rem] leading-7 text-charcoal/78">
                                {item.value}
                              </dd>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </dl>

                  <div className="space-y-4">
                    <div className="grid gap-2" ref={quantityRef}>
                      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-charcoal/54">
                        Quantity
                      </p>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setQuantityOpen((current) => !current)}
                          className="flex min-h-12 w-full items-center justify-between rounded-[0.4rem] border border-espresso/12 bg-white px-4 text-left text-[0.96rem] font-medium text-espresso transition duration-200 hover:border-espresso/20 focus:outline-none focus:ring-2 focus:ring-mob-black/10"
                          aria-haspopup="listbox"
                          aria-expanded={quantityOpen}
                        >
                          <span>{quantity}</span>
                          <ChevronDown
                            className={`h-4 w-4 text-charcoal/56 transition duration-200 ${
                              quantityOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <div
                          className={`absolute left-0 right-0 top-[calc(100%+0.45rem)] z-20 overflow-hidden rounded-[0.5rem] border border-espresso/12 bg-white shadow-[0_16px_30px_rgba(10,10,10,0.08)] transition duration-200 ${
                            quantityOpen
                              ? "translate-y-0 opacity-100"
                              : "pointer-events-none -translate-y-1 opacity-0"
                          }`}
                        >
                          <div className="grid py-1" role="listbox" aria-label="Quantity">
                            {quantityOptions.map((option) => {
                              const value = String(option);
                              const selected = value === quantity;

                              return (
                                <button
                                  key={option}
                                  type="button"
                                  role="option"
                                  aria-selected={selected}
                                  onClick={() => {
                                    setQuantity(value);
                                    setQuantityOpen(false);
                                  }}
                                  className={`flex min-h-11 items-center justify-between px-4 text-[0.95rem] transition ${
                                    selected
                                      ? "bg-mob-black text-paper"
                                      : "text-espresso hover:bg-warm-concrete/45"
                                  }`}
                                >
                                  <span>{value}</span>
                                  <Check
                                    className={`h-4 w-4 transition ${
                                      selected ? "opacity-100" : "opacity-0"
                                    }`}
                                  />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button
                      type="button"
                      onClick={handleAddToCart}
                      className="w-full justify-center bg-mob-black hover:bg-mob-red"
                    >
                      {added ? "Added ✓" : "Add to Cart"}
                    </Button>

                    <Button href="/beans" variant="text-link" withArrow>
                      View Full Details
                    </Button>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="mx-auto mt-8 max-w-[44rem] text-center sm:mt-10">
            <p className="text-[0.94rem] leading-7 text-charcoal/62 sm:text-[0.98rem]">
              We want the bag you take home to feel connected to the cup you had here: roasted with care, easy to brew, and good enough to become part of your own routine.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
