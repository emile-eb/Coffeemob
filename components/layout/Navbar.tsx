"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigationItems, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-espresso/12 bg-paper transition duration-300">
      <Container className="flex min-h-[68px] items-center justify-between gap-4 sm:min-h-[76px] sm:gap-6">
        <Link href="/" className="relative block h-9 w-[8.75rem] sm:h-10 sm:w-[9.75rem]" aria-label="Coffee Mob home">
          <Image
            src="/images/Logo.png"
            alt="Coffee Mob"
            fill
            priority
            className="object-contain object-left"
            sizes="156px"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-charcoal/66 transition hover:text-mob-red",
                pathname === item.href && "text-mob-red"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="/beans">Shop Beans</Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-[0.35rem] border text-espresso transition lg:hidden",
            open ? "border-mob-black bg-mob-black text-paper" : "border-espresso/12 bg-paper"
          )}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label="Toggle navigation menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-espresso/12 bg-paper lg:hidden"
            id="mobile-navigation"
          >
            <Container className="pb-6 pt-5">
              <div className="grid gap-6">
                <div className="rounded-[0.7rem] border border-espresso/12 bg-warm-concrete px-5 py-5">
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-charcoal/54">
                    Navigation
                  </p>
                  <div className="mt-4 grid gap-2">
                    {navigationItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between border-b border-espresso/10 py-3 text-[1.18rem] text-espresso transition last:border-b-0 hover:text-mob-red",
                          pathname === item.href && "text-mob-red"
                        )}
                      >
                        <span className="font-display uppercase tracking-[0.02em]">{item.label}</span>
                        <span className="text-[0.72rem] uppercase tracking-[0.18em] text-charcoal/42">
                          Go
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 rounded-[0.7rem] bg-mob-black px-5 py-5 text-paper">
                  <div className="grid gap-4 border-b border-paper/12 pb-4">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-cream/58">
                      Visit
                    </p>
                    <div className="space-y-1 text-[1rem] leading-6 text-cream/86">
                      <p>{siteConfig.address}</p>
                      <p>{siteConfig.hours}</p>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-cream/58">
                      Connect
                    </p>
                    <div className="space-y-1 text-[1rem] leading-6 text-cream/86">
                      <Link href={siteConfig.instagram}>Instagram</Link>
                      <p>{siteConfig.email}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <Button href="/beans" className="w-full justify-center">
                    Shop Beans
                  </Button>
                  <Button href="/visit" variant="secondary" className="w-full justify-center border-espresso/14">
                    Visit the Cafe
                  </Button>
                </div>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
