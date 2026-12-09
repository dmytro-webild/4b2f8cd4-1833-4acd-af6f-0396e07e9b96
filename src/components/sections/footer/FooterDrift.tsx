"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href: string };

type FooterColumn = { title: string; links: FooterLink[] };

type FooterDriftProps = {
  brand?: string;
  note?: string;
  columns?: FooterColumn[];
  copyright?: string;
  className?: string;
};

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function FooterDrift({
  brand = "LUMEN.",
  note = "Stratégia, kreativitás és digitális megoldások egy helyen. Segítünk, hogy vállalkozásod kitűnjön, fejlődjön és maradandó benyomást keltsen. — Ötletekből érték.",
  columns = [
    {
      title: "Navigáció",
      links: [
        { text: "Kezdőlap", href: "#home" },
        { text: "Miért a Lumen?", href: "#why-us" },
        { text: "Szolgáltatások", href: "#services" },
        { text: "Folyamat", href: "#process" },
        { text: "Referenciáink", href: "#portfolio" },
        { text: "Bemutatkozás", href: "#about" },
        { text: "GYIK", href: "#faq" },
      ]
    },
    {
      title: "Kapcsolat",
      links: [
        { text: "+36 70 599 5864", href: "tel:+36705995864" },
        { text: "lumen.agency@outlook.hu", href: "mailto:lumen.agency@outlook.hu" },
        { text: "www.lumenbrand.net", href: "https://www.lumenbrand.net" },
      ]
    },
    {
      title: "Szolgáltatások",
      links: [
        { text: "Videó- és fotógyártás", href: "#services" },
        { text: "Közösségimédia-menedzsment", href: "#services" },
        { text: "Arculat- és márkaépítés", href: "#services" },
        { text: "Online hirdetések", href: "#services" },
        { text: "Employer Branding", href: "#services" },
      ]
    }
  ],
  copyright = "© 2026 Lumen Agency. Minden jog fenntartva.",
  className,
}: FooterDriftProps) {
  const reduce = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLParagraphElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const text = measureRef.current;
    if (!box || !text) return;
    const fit = () => {
      const width = text.scrollWidth;
      if (width > 0) setScale(box.clientWidth / width);
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [brand]);

  const rise = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { ...spring, delay } };

  return (
    <footer aria-label="Lumen lábléc" className={cn("relative bg-background pt-[calc(var(--section-space)/2)] text-foreground", className)}>
      <div className="relative isolate mx-[var(--panel-inset)] mb-[var(--panel-inset)] overflow-hidden rounded-[var(--radius-card)] bg-card pt-[clamp(2.5rem,5vw,4.5rem)] text-card-foreground shadow-xs">
        <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(2.5rem,5vw,3.5rem)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)]">
          
          <motion.div {...rise(0)} className="flex flex-col gap-4">
            <a href="#home" aria-label={brand} className="flex w-fit min-w-0 items-center">
              <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-medium leading-[1.2] tracking-[var(--heading-tracking)]">
                {brand}
              </p>
            </a>
            {note && (
              <p className="max-w-[22rem] text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                {note}
              </p>
            )}
          </motion.div>

          {columns.length > 0 && (
            <nav aria-label="Lábléc navigáció" className="grid grid-cols-1 gap-x-[var(--gap)] gap-y-[2rem] sm:grid-cols-3">
              {columns.map((column, i) => (
                <motion.div key={`${i}-${column.title}`} {...rise(0.1 + i * 0.08)} className="flex min-w-0 flex-col gap-[1rem]">
                  <h3 className="font-semibold text-[length:var(--text-label)] uppercase tracking-wider text-foreground">{column.title}</h3>
                  <div className="flex flex-col gap-[0.625rem]">
                    {column.links.map((link, j) => (
                      <a
                        key={`${j}-${link.text}`}
                        href={link.href}
                        className="w-fit text-[length:var(--text-body)] leading-[1.5] text-muted-foreground transition-colors duration-300 hover:text-foreground"
                      >
                        {link.text}
                      </a>
                    ))}
                  </div>
                </motion.div>
              ))}
            </nav>
          )}
        </div>

        <div className="mx-auto mt-[clamp(3rem,6vw,4.5rem)] flex w-[var(--container)] flex-wrap items-center justify-between gap-x-[var(--gap)] gap-y-[0.75rem] border-t border-border/60 pt-[1.25rem]">
          {copyright && <p className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">{copyright}</p>}
          <a href="#home" className="group flex items-center gap-[0.625rem] text-[length:var(--text-small)] font-medium text-foreground transition-colors hover:text-muted-foreground">
            Vissza a tetejére ↑
          </a>
        </div>

        {/* Large Brand Wordmark */}
        <div ref={boxRef} aria-hidden="true" className="relative mx-auto mt-[clamp(1.5rem,4vw,3rem)] w-[var(--container)] min-w-0">
          <p ref={measureRef} className="invisible absolute left-0 top-0 w-max whitespace-pre font-[family-name:var(--font-heading)] text-[length:var(--text-display)] font-semibold leading-none tracking-[-0.07em]">
            {brand}
          </p>
          <div style={{ fontSize: `calc(var(--text-display) * ${scale})` }} className="h-[0.78em] overflow-hidden">
            <motion.p
              initial={reduce ? false : { y: "0.3em" }}
              whileInView={{ y: "0em" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={spring}
              className="whitespace-pre bg-linear-to-b from-foreground to-foreground/30 bg-clip-text font-[family-name:var(--font-heading)] font-semibold leading-none tracking-[-0.07em] text-transparent"
            >
              {brand}
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  );
}
