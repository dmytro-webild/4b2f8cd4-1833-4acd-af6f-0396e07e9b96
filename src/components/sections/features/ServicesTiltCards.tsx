"use client";

import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ServiceItem = {
  num: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
};

type ServicesTiltCardsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: ServiceItem[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    num: "01",
    icon: "🎬",
    title: "Videó- és fotógyártás",
    description: "Látványos és professzionális vizuális tartalmakat készítünk, amelyek bemutatják vállalkozásod értékeit, megragadják a figyelmet és erősítik márkád megjelenését.",
    features: [
      "Reklámfilmek és promóciós videók",
      "Céges bemutatkozó filmek",
      "Termék- és szolgáltatásfotózás",
      "Reels és TikTok videók",
      "Rendezvény- és eseményvideók",
      "Videóvágás és utómunka",
      "Kreatív videókoncepciók kidolgozása"
    ]
  },
  {
    num: "02",
    icon: "📱",
    title: "Közösségimédia-menedzsment",
    description: "Tudatos és következetes online jelenlétet alakítunk ki, amely segít a vállalkozásoknak kapcsolatot teremteni célközönségükkel és növelni márkájuk ismertségét.",
    features: [
      "Instagram-, Facebook- és TikTok-kezelés",
      "Közösségimédia-stratégia",
      "Tartalomnaptár készítése",
      "Posztok és bejegyzések tervezése",
      "Szövegírás és kreatív tartalomkészítés",
      "Közösségkezelés és aktivitásnövelés",
      "Havi teljesítményértékelés"
    ]
  },
  {
    num: "03",
    icon: "🎨",
    title: "Arculat- és márkaépítés",
    description: "Egyedi és következetes vizuális identitást hozunk létre, amely megkülönbözteti vállalkozásodat a versenytársaktól, és hosszú távon felismerhetővé teszi márkádat.",
    features: [
      "Logótervezés",
      "Teljes arculattervezés",
      "Grafikai tervezés",
      "Névjegykártyák és céges anyagok",
      "Reklám- és marketinganyagok tervezése"
    ]
  },
  {
    num: "04",
    icon: "💡",
    title: "Kreatív kampányok és reklámkommunikáció",
    description: "Egyedi kreatív koncepciókat és átgondolt kampányokat dolgozunk ki, amelyek segítenek hatékonyabban megszólítani a célközönséget és emlékezetessé tenni a márkát.",
    features: [
      "Reklámkampányok tervezése",
      "Kampánykoncepciók kidolgozása",
      "Kreatív reklámszövegek írása",
      "Szezonális és alkalmi kampányok",
      "Termék- és szolgáltatásbevezető kampányok",
      "Kreatív kommunikációs megoldások"
    ]
  },
  {
    num: "05",
    icon: "📊",
    title: "Online hirdetések és kampánykezelés",
    description: "Célzott digitális hirdetési megoldásokkal támogatjuk a vállalkozások online láthatóságát, érdeklődőszerzését és kampánycéljainak elérését.",
    features: [
      "Facebook- és Instagram-hirdetések",
      "Kampánytervezés és optimalizálás",
      "Célközönségek meghatározása",
      "Hirdetési eredmények elemzése"
    ]
  },
  {
    num: "06",
    icon: "👥",
    title: "Employer Branding – Munkáltatói márkaépítés",
    description: "Segítünk a vállalkozásoknak vonzó és hiteles munkáltatói márkát kialakítani, amely erősíti a cég megítélését, támogatja a munkavállalók megszólítását.",
    features: [
      "Munkáltatói márkastratégia kialakítása",
      "Toborzási és employer branding kampányok",
      "Munkavállalói interjúk és történetek",
      "Munkahelyi kultúrát bemutató tartalmak",
      "Toborzási kreatívok és grafikai anyagok",
      "Közösségimédia-kommunikáció támogatása"
    ]
  },
  {
    num: "07",
    icon: "🧭",
    title: "Marketingtanácsadás és stratégia",
    description: "Átgondolt marketingstratégiával segítjük a vállalkozásokat abban, hogy tudatosabban építsék márkájukat, hatékonyabban kommunikáljanak és megtalálják a megfelelő irányt.",
    features: [
      "Marketingaudit és helyzetelemzés",
      "Versenytárselemzés",
      "Célcsoport- és piacmeghatározás",
      "Marketingstratégia kidolgozása",
      "Kommunikációs stratégia kialakítása",
      "Marketingkampányok tervezése",
      "Havi marketingtervek készítése",
      "Marketingteljesítmény és eredmények értékelése"
    ]
  }
];

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function ServicesTiltCards({
  tag = "SZOLGÁLTATÁSOK",
  title = "Kreativitás, stratégia és egyedi megoldások – egy helyen.",
  description = "A Lumen komplex kreatív és marketingmegoldásokkal támogatja a vállalkozásokat márkájuk építésében, digitális jelenlétük fejlesztésében és piaci megjelenésük erősítésében.",
  items = DEFAULT_SERVICES,
  ariaLabel,
  className,
}: ServicesTiltCardsProps) {
  const reduce = useReducedMotion();

  return (
    <section id="services" aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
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

        <MakroTitle
          text={title}
          className="max-w-[22em] text-center text-[length:var(--text-h1)] font-light leading-[1.2] tracking-[var(--heading-tracking)]"
        />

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

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid w-full grid-cols-1 gap-[var(--gap)] md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <motion.article
              key={index}
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ ...spring, delay: (index % 3) * 0.08 }}
              className="kit-card flex flex-col justify-between gap-6 p-[clamp(1.25rem,2.5vw,2rem)] border border-border/50 shadow-xs transition-shadow duration-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border/60 pb-4 mb-4">
                  <span className="flex size-10 items-center justify-center rounded-full bg-background text-xl shadow-xs">
                    {item.icon}
                  </span>
                  <span className="rounded-full bg-accent/30 px-3 py-0.5 font-mono text-[length:var(--text-small)] font-semibold text-accent-foreground">
                    {item.num}
                  </span>
                </div>
                <h3 className="text-[length:var(--text-h3)] font-normal leading-[1.3] mb-3">{item.title}</h3>
                <p className="text-[length:var(--text-body)] leading-[1.6] text-muted-foreground mb-6">{item.description}</p>
              </div>

              <div className="pt-4 border-t border-border/60">
                <p className="font-medium text-[length:var(--text-small)] text-foreground mb-3 uppercase tracking-wider">Részletek:</p>
                <ul className="flex flex-col gap-2">
                  {item.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-[length:var(--text-small)] text-muted-foreground">
                      <span className="flex size-1.5 shrink-0 rounded-full bg-accent mt-2" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
