"use client";

import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

type ProcessStepsProps = {
  tag?: string;
  title?: string;
  description?: string;
  steps?: ProcessStep[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Kapcsolatfelvétel",
    description: "Megismerjük vállalkozásodat, céljaidat és elképzeléseidet."
  },
  {
    step: "02",
    title: "Igényfelmérés",
    description: "Meghatározzuk a feladatokat, a lehetőségeket és a közös munka irányát."
  },
  {
    step: "03",
    title: "Koncepcióalkotás",
    description: "Kidolgozzuk a megfelelő kreatív és stratégiai megoldásokat."
  },
  {
    step: "04",
    title: "Megvalósítás",
    description: "Elkészítjük és kivitelezzük a jóváhagyott terveket."
  },
  {
    step: "05",
    title: "Értékelés és továbbfejlesztés",
    description: "Áttekintjük az eredményeket és meghatározzuk a további fejlődési lehetőségeket."
  }
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function ProcessSteps({
  tag = "FOLYAMAT",
  title = "Hogyan dolgozunk?",
  description = "A sikeres együttműködés nálunk átgondolt és átlátható folyamatra épül.",
  steps = DEFAULT_STEPS,
  ariaLabel,
  className,
}: ProcessStepsProps) {
  const reduce = useReducedMotion();

  return (
    <section id="process" aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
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

        <MakroTitle text={title} className="max-w-[18ch] text-[length:var(--text-h1)] font-light leading-[1.2]" />

        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.1 }}
            className="mt-4 max-w-[36rem] text-[length:var(--text-body-lg)] leading-[1.5] text-balance text-muted-foreground"
          >
            {description}
          </motion.p>
        )}
      </div>

      <div className="mx-auto mt-[clamp(2.5rem,5vw,4rem)] grid w-[var(--container)] grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((item, index) => (
          <motion.article
            key={index}
            initial={reduce ? false : { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ ...spring, delay: index * 0.1 }}
            className="kit-card flex flex-col justify-start gap-4 p-[clamp(1.25rem,2vw,1.75rem)] border border-border/50 shadow-xs h-full"
          >
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <span className="flex size-8 items-center justify-center rounded-full bg-accent text-[length:var(--text-small)] font-semibold text-accent-foreground">
                {item.step}
              </span>
              <span className="size-2 rounded-full bg-accent" />
            </div>

            <div className="flex flex-col gap-2 flex-1">
              <h3 className="text-[length:calc(var(--text-h3)*0.8)] font-medium leading-[1.35] lg:min-h-[2.7em] flex items-start">
                {item.title}
              </h3>
              <p className="text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                {item.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
