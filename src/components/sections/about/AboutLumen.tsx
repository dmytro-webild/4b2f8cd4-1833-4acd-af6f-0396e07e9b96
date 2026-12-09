"use client";

import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import Media from "@/components/kit/Media";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutLumenProps = {
  tag?: string;
  title?: string;
  ariaLabel?: string;
  className?: string;
};

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function AboutLumen({
  tag = "BEMUTATKOZÁS",
  title = "Ismerd meg a Lument!",
  ariaLabel,
  className,
}: AboutLumenProps) {
  const reduce = useReducedMotion();

  return (
    <section id="about" aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        
        <div className="flex flex-col items-center text-center">
          {tag && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={spring}
              className="mb-4 rounded-full bg-card px-4 py-1 text-[length:var(--text-label)] font-medium text-foreground shadow-xs uppercase tracking-wide"
            >
              {tag}
            </motion.p>
          )}
          <MakroTitle text={title} className="max-w-[20em] text-[length:var(--text-h1)] font-light leading-[1.2]" />
        </div>

        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-[var(--gap)] items-stretch">
          
          {/* Main About Card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={spring}
            className="lg:col-span-7 kit-card flex flex-col justify-between gap-6 p-[clamp(1.5rem,3vw,2.5rem)] border border-border/50 shadow-xs"
          >
            <div className="flex flex-col gap-4">
              <h3 className="text-[length:var(--text-h2)] font-light leading-tight">
                Kreativitás, amely értéket teremt
              </h3>
              
              <div className="flex flex-col gap-4 text-[length:var(--text-body-lg)] leading-[1.65] text-muted-foreground">
                <p>
                  A Lumen egy kreatív marketingstúdió, amely hisz az egyedi ötletek, a tudatos márkaépítés és a minőségi megjelenés erejében. Célunk, hogy a vállalkozások ne csupán jelen legyenek a digitális világban, hanem valóban kitűnjenek és emlékezetessé váljanak.
                </p>
                <p>
                  Munkánk során a kreativitást és a modern vizuális megoldásokat ötvözzük, legyen szó videógyártásról, közösségimédia-kezelésről, arculattervezésről vagy kreatív kampányok megvalósításáról.
                </p>
                <p>
                  Hiszünk abban, hogy a részletek teszik igazán különlegessé az összképet. Éppen ezért minden munkánkban a minőségre, az igényességre és a következetes megjelenésre törekszünk.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-border/60 flex items-center justify-between">
              <span className="font-mono text-[length:var(--text-small)] font-semibold text-accent-foreground bg-accent/40 px-3 py-1 rounded-full uppercase tracking-wider">
                LUMEN. – Ötletekből érték.
              </span>
              <span className="size-2.5 rounded-full bg-accent" />
            </div>
          </motion.div>

          {/* Featured News / Values Card */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ ...spring, delay: 0.15 }}
            className="lg:col-span-5 kit-card flex flex-col justify-between gap-6 p-[clamp(1.5rem,3vw,2.5rem)] border border-border/50 shadow-xs"
          >
            <div className="flex flex-col gap-4">
              <span className="inline-block self-start font-mono text-[length:var(--text-small)] font-semibold text-muted-foreground uppercase tracking-wider">
                HÍREK · 2026. NOV. 9.
              </span>
              <h3 className="text-[length:var(--text-h3)] font-normal leading-snug">
                Több mint kreativitás. Értékteremtés.
              </h3>
              <p className="text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
                Hiszünk abban, hogy egy erős márka nem csupán jól néz ki, hanem üzenetet közvetít, kapcsolatot épít és eredményeket teremt. Mi a kreativitást tudatos marketinggel ötvözzük, hogy minden projekt valódi értéket képviseljen.
              </p>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] border border-border/50 shadow-xs">
              <Media
                src="https://site-2871605.mozfiles.com/files/2871605/inlinepictures/800/ai-1794227469-87d0a665-6cb910c0.jpg"
                alt="Lumen Agency kreatív stúdió"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
