"use client";

import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import MakroNotchArrow from "@/components/kit/MakroNotchArrow";
import Media from "@/components/kit/Media";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ReferenceItem = {
  client: string;
  category: string;
  logoUrl?: string;
  logoScale?: string;
  tasks: string[];
};

type PortfolioReferencesProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: ReferenceItem[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_REFERENCES: ReferenceItem[] = [
  {
    client: "VATAM GROUP",
    category: "Marketing és márkaépítés",
    logoUrl: "https://storage.googleapis.com/webild/users/user_3NFSNfcKO0viL3qiC1n0Umz7X7k/uploaded-1796849669300-94lt3cg0.png",
    logoScale: "scale-115 sm:scale-125",
    tasks: [
      "Közösségimédia-tartalmak és bejegyzések",
      "Marketingkommunikáció és kampányötletek",
      "Márkaépítési és arculati koncepciók",
      "Kreatív videós tartalmak"
    ]
  },
  {
    client: "KLÍMA GENERÁCIÓ",
    category: "Marketing és kampánykommunikáció",
    logoUrl: "https://storage.googleapis.com/webild/users/user_3NFSNfcKO0viL3qiC1n0Umz7X7k/uploaded-1796849577688-kwhus9gw.png",
    logoScale: "scale-110 sm:scale-120",
    tasks: [
      "Midea termékek promóciós kampányai",
      "Black Week kampánykommunikáció",
      "Reklámszövegek és közösségimédia-posztok",
      "Akciós ajánlatok kreatív megjelenítése"
    ]
  },
  {
    client: "450° by TZG",
    category: "Kreatív marketing és kommunikáció",
    logoUrl: "https://storage.googleapis.com/webild/users/user_3NFSNfcKO0viL3qiC1n0Umz7X7k/uploaded-1796849760536-b7wj6h2i.jpg",
    logoScale: "translate-y-2 sm:translate-y-2.5 scale-[1.55] sm:scale-[1.7] group-hover:translate-y-2 group-hover:scale-[1.65] group-hover:sm:scale-[1.8]",
    tasks: [
      "Közösségimédia-tartalmak",
      "Promóciós kommunikáció",
      "Kreatív kampányötletek",
      "Márka online megjelenésének támogatása"
    ]
  },
  {
    client: "CSERI PINCÉSZET",
    category: "Social media és videós tartalomgyártás",
    logoUrl: "https://site-2871605.mozfiles.com/files/2871605/logolist/s/cseri-faae9219.png",
    logoScale: "scale-110 sm:scale-120",
    tasks: [
      "Social media videók készítése",
      "Rövid, figyelemfelkeltő promóciós videók",
      "Rendezvények és programok videós bemutatása",
      "Közösségimédia-tartalmak támogatása",
      "Rendezvényekhez kapcsolódó marketingötletek",
      "Promóciós és kommunikációs koncepciók"
    ]
  }
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function PortfolioReferences({
  tag = "REFERENCIÁINK",
  title = "Munkáink, amelyek önmagukért beszélnek",
  description = "Minden projekt egy új lehetőség arra, hogy kreatív ötletekből valódi értéket teremtsünk. Ismerd meg eddigi munkáinkat és sikeres együttműködéseinket.",
  items = DEFAULT_REFERENCES,
  ariaLabel,
  className,
}: PortfolioReferencesProps) {
  const reduce = useReducedMotion();

  return (
    <section id="portfolio" aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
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

        <MakroTitle text={title} className="max-w-[22em] text-center text-[length:var(--text-h1)] font-light leading-[1.2]" />

        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.1 }}
            className="mt-4 max-w-[36rem] text-center text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
          >
            {description}
          </motion.p>
        )}

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid w-full grid-cols-1 gap-[var(--gap)] sm:grid-cols-2">
          {items.map((item, index) => (
            <motion.article
              key={index}
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ ...spring, delay: index * 0.1 }}
              className="group kit-card relative flex flex-col justify-between p-[clamp(1.5rem,3vw,2.25rem)] pb-[clamp(3.5rem,5vw,4.5rem)] border border-border/50 shadow-xs transition-all duration-300 hover:shadow-md"
            >
              <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-border/60 pb-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[length:var(--text-h2)] font-light tracking-wide">{item.client}</h3>
                    <p className="mt-1 inline-block rounded-full bg-accent/30 px-3 py-0.5 text-[length:var(--text-small)] font-medium text-accent-foreground">
                      {item.category}
                    </p>
                  </div>
                  {item.logoUrl && (
                    <div className="h-20 sm:h-24 w-36 sm:w-48 rounded-[var(--radius-image)] bg-white p-2 flex items-center justify-center border border-border/70 shrink-0 shadow-xs overflow-hidden">
                      <Media
                        src={item.logoUrl}
                        alt={item.client}
                        className={cn("h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-110", item.logoScale ?? "scale-110")}
                      />
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <p className="font-medium text-[length:var(--text-small)] text-foreground mb-3 uppercase tracking-wider">Elvégzett feladatok:</p>
                  <ul className="flex flex-col gap-2">
                    {item.tasks.map((task, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-2.5 text-[length:var(--text-body)] text-muted-foreground">
                        <span className="flex size-1.5 shrink-0 rounded-full bg-accent mt-2" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <MakroNotchArrow />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
