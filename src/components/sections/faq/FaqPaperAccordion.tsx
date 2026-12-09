"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;
const OPEN_SPRING = { type: "spring", stiffness: 500, damping: 60, mass: 1 } as const;

type Item = { title: string; description: string };

type FaqPaperAccordionProps = {
  tag?: string;
  title?: string;
  items?: Item[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Item[] = [
  {
    title: "Milyen területeken tudtok segíteni?",
    description: "Komplex kreatív és marketingmegoldásokkal támogatjuk a vállalkozásokat: videó- és fotógyártás, közösségimédia-kezelés, arculattervezés, online hirdetések, kreatív kampányok, employer branding és stratégiai tanácsadás."
  },
  {
    title: "Készítetek videókat és fotókat közösségi médiára?",
    description: "Igen, látványos és professzionális vizuális tartalmakat készítünk. Reklámfilmek, céges bemutatkozók, Reels, TikTok videók és termékfotók gyártását vállaljuk a koncepciótól az utómunkáig."
  },
  {
    title: "Vállaljátok a közösségi oldalak kezelését?",
    description: "Igen, tudatos és következetes online jelenlétet alakítunk ki az Instagram, Facebook és TikTok felületeken. Tartalomnaptárt készítünk, posztokat tervezünk, szöveget írunk és havi teljesítményértékelést nyújtunk."
  },
  {
    title: "Kezeltek Facebook- és Instagram-hirdetéseket?",
    description: "Igen, célzott digitális hirdetési megoldásokkal támogatjuk az online láthatóságot, az érdeklődőszerzést és a kampánycélok elérését kampánytervezéssel és folyamatos optimalizálással."
  },
  {
    title: "Arculat- és grafikai tervezésben is tudtok segíteni?",
    description: "Igen, egyedi és következetes vizuális identitást hozunk létre: logótervezés, teljes arculattervezés, grafikai tervezés, névjegykártyák és marketinganyagok készítése."
  },
  {
    title: "Marketingstratégiában is tudtok segíteni?",
    description: "Igen, átgondolt marketingstratégiával segítjük a vállalkozásokat. Marketingaudittal, versenytárselemzéssel és személyre szabott kommunikációs stratégiával építjük márkádat."
  }
];

export default function FaqPaperAccordion({
  tag = "GYAKORI KÉRDÉSEK",
  title = "Gyakran ismételt kérdések",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: FaqPaperAccordionProps) {
  const reduce = useReducedMotion();
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {tag && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={SPRING}
            className="mb-4 rounded-full bg-card px-4 py-1 text-[length:var(--text-label)] font-medium text-foreground shadow-xs uppercase tracking-wide"
          >
            {tag}
          </motion.p>
        )}

        <MakroTitle text={title} className="max-w-[18em] text-center text-[length:var(--text-h1)] font-light leading-[1.2]" />

        <ul className="mt-[clamp(2.5rem,5vw,3.5rem)] flex w-full max-w-[48rem] flex-col gap-3">
          {items.map((item, index) => {
            const isOpen = open === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;
            return (
              <motion.li
                key={`${index}-${item.title}`}
                initial={reduce ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ ...SPRING, delay: Math.min(index, 5) * 0.05 }}
                className="rounded-[var(--radius-image)] bg-card text-card-foreground shadow-xs border border-border/40 overflow-hidden"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-start justify-between gap-6 px-[clamp(1.25rem,2.6vw,2.25rem)] py-[clamp(1.25rem,2.2vw,1.5rem)] text-left text-[length:calc(var(--text-h3)*0.85)] font-normal leading-[1.35] tracking-[-0.01em]"
                  >
                    <span className="text-balance">{item.title}</span>
                    <Plus
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className={cn(
                        "mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)]",
                        isOpen && "rotate-45 text-foreground",
                      )}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={OPEN_SPRING}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[42em] px-[clamp(1.25rem,2.6vw,2.25rem)] pb-[clamp(1.25rem,2.2vw,1.75rem)] text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground">
                        {item.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
