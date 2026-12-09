"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavItem = { name: string; href: string };

type NavbarDriftProps = {
  brand?: string;
  navItems?: NavItem[];
  primaryButton?: { text: string; href: string };
  className?: string;
};

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;
const variantSpring = { type: "spring", bounce: 0, duration: 0.8 } as const;

export default function NavbarDrift({
  brand = "LUMEN.",
  navItems = [
    { name: "Kezdőlap", href: "#home" },
    { name: "Miért a Lumen?", href: "#why-us" },
    { name: "Szolgáltatások", href: "#services" },
    { name: "Folyamat", href: "#process" },
    { name: "Referenciáink", href: "#portfolio" },
    { name: "Bemutatkozás", href: "#about" },
    { name: "GYIK", href: "#faq" },
  ],
  primaryButton = { text: "Kérj ajánlatot", href: "#contact" },
  className,
}: NavbarDriftProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  useMenuDialog(open, panelRef, () => setOpen(false));

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const solid = scrolled || open;

  return (
    <motion.header
      initial={reduce ? false : { opacity: 0, y: -80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={spring}
      className={`fixed inset-x-0 top-[0.75rem] z-[60] ${className ?? ""}`}
    >
      <div
        className={`relative mx-auto w-[var(--container)] rounded-[var(--radius-card)] transition-colors duration-700 ${
          solid
            ? "bg-[color-mix(in_srgb,var(--card)_92%,transparent)] text-card-foreground backdrop-blur-[12px] shadow-sm"
            : "bg-transparent text-foreground"
        }`}
      >
        <div className="flex h-[3.5rem] items-center justify-between gap-[var(--gap)] pl-[1.25rem] pr-[0.625rem]">
          <a href="#home" aria-label={brand} className="flex min-h-[44px] min-w-0 items-center">
            <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-medium leading-none tracking-[var(--heading-tracking)]">
              {brand}
            </p>
          </a>

          <nav aria-label="Fő navigáció" className="hidden min-w-0 items-center gap-[clamp(1rem,2.2vw,2rem)] lg:flex">
            {navItems.map((item, i) => (
              <a
                key={`${i}-${item.name}`}
                href={item.href}
                className="whitespace-nowrap text-[length:var(--text-small)] font-normal leading-[1.5] opacity-80 transition-opacity duration-300 hover:opacity-100"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-[0.5rem]">
            {primaryButton && (
              <a href={primaryButton.href} className="btn-secondary btn-nav btn-sm hidden lg:inline-flex">
                {primaryButton.text}
              </a>
            )}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
              className="relative flex size-[44px] items-center justify-center rounded-[0.75rem] bg-card text-card-foreground lg:hidden"
            >
              <div aria-hidden="true" className="relative h-[8px] w-[18px]">
                <motion.div
                  initial={false}
                  animate={open ? { top: "50%", y: "-50%", rotate: 45 } : { top: "0%", y: "0%", rotate: 0 }}
                  transition={variantSpring}
                  className="absolute left-0 h-[1.5px] w-full rounded-full bg-current"
                />
                <motion.div
                  initial={false}
                  animate={open ? { top: "50%", y: "-50%", rotate: -45 } : { top: "100%", y: "-100%", rotate: 0 }}
                  transition={variantSpring}
                  className="absolute left-0 h-[1.5px] w-full rounded-full bg-current"
                />
              </div>
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="panel"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobil menü"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={reduce ? { duration: 0 } : variantSpring}
              className="overflow-hidden lg:hidden"
            >
              <div className="flex max-h-[calc(100svh-6rem)] flex-col gap-[1.25rem] overflow-y-auto px-[1.25rem] pb-[1.5rem] pt-[0.5rem]">
                <div className="flex flex-col gap-1 border-t border-border/50 pt-2">
                  {navItems.map((item, i) => (
                    <motion.a
                      key={`${i}-${item.name}`}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...spring, delay: 0.05 + i * 0.04 }}
                      className="py-2 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-light leading-[1.25] tracking-[var(--heading-tracking)]"
                    >
                      {item.name}
                    </motion.a>
                  ))}
                </div>
                {primaryButton && (
                  <a href={primaryButton.href} onClick={() => setOpen(false)} className="btn-primary w-full">
                    {primaryButton.text}
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
