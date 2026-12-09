"use client";

import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ValueItem = {
  icon: string;
  title: string;
  description: string;
};

type StatementStarPassageProps = {
  label?: string;
  title?: string;
  items?: ValueItem[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: ValueItem[] = [
  {
    icon: "💡",
    title: "Egyedi kreatív szemlélet",
    description: "Minden vállalkozás más. Mi személyre szabott ötletekkel és megoldásokkal dolgozunk."
  },
  {
    icon: "🎯",
    title: "Tudatos stratégia",
    description: "Nemcsak látványos tartalmakat készítünk, hanem átgondolt marketingmegoldásokat építünk."
  },
  {
    icon: "🎨",
    title: "Minőség minden részletben",
    description: "A tervezéstől a megvalósításig figyelünk a következetes és igényes megjelenésre."
  },
  {
    icon: "🤝",
    title: "Partneri együttműködés",
    description: "Fontos számunkra, hogy megértsük ügyfeleink céljait, és közösen dolgozzunk a megvalósításukon."
  }
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function StatementStarPassage({
  label = "✨ Miért a Lumen?",
  title = "Ötletekből érték – tudatos márkastratégia",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className
}: StatementStarPassageProps) {
  const reduce = useReducedMotion();

  return (
    <section id="why-us" aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {label && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={spring}
            className="mb-4 rounded-full bg-card px-4 py-1 text-[length:var(--text-label)] font-medium text-foreground shadow-xs"
          >
            {label}
          </motion.p>
        )}

        <MakroTitle
          text={title}
          className="max-w-[20em] text-center text-[length:var(--text-h1)] font-light leading-[1.2] tracking-[var(--heading-tracking)]"
        />

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid w-full grid-cols-1 gap-[var(--gap)] sm:grid-cols-2">
          {items.map((item, index) => (
            <motion.article
              key={index}
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ ...spring, delay: index * 0.08 }}
              className="kit-card flex flex-col justify-between gap-6 p-[clamp(1.5rem,3vw,2.25rem)] border border-border/50 shadow-xs transition-shadow duration-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-full bg-background text-2xl shadow-xs">
                  {item.icon}
                </span>
                <span className="font-mono text-[length:var(--text-small)] font-medium text-muted-foreground">
                  {`0${index + 1}`}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-[length:var(--text-h3)] font-normal leading-[1.3]">{item.title}</h3>
                <p className="text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
