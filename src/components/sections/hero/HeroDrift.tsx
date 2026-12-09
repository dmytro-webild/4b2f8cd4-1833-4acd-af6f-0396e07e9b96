"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import GrainTitle from "@/components/kit/GrainTitle";
import { MotionMedia } from "@/components/kit/Media";

type HeroDriftProps = {
  title?: string;
  description?: string;
  tags?: string[];
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  introDelay?: number;
  className?: string;
};

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;
const calm = { duration: 1.4, ease: [0.22, 1, 0.36, 1] } as const;

export default function HeroDrift({
  title = "TÖBB MINT JELENLÉT. VALÓDI MÁRKAÉPÍTÉS.",
  description = "Segítünk vállalkozásodnak kitűnni a digitális világban. Kreatív tartalmakkal, tudatos stratégiával és modern marketingmegoldásokkal építjük márkád jövőjét.",
  tags = ["KREATÍV TARTALMAK", "TUDATOS STRATÉGIA", "MODERN MEGOLDÁSOK", "MÁRKAÉPÍTÉS"],
  primaryButton = { text: "KÉRJ AJÁNLATOT", href: "#contact" },
  secondaryButton = { text: "SZOLGÁLTATÁSOK", href: "#services" },
  introDelay = 0,
  className,
}: HeroDriftProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.6 });
  const imageY = useTransform(progress, [0, 1], ["0%", reduce ? "0%" : "5%"]);

  const appear = (y: number, delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { ...spring, delay: delay + introDelay } };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Kezdőlap"
      className={`relative isolate overflow-hidden bg-background pb-[var(--section-space)] pt-[clamp(6.5rem,9vw,8.5rem)] text-foreground ${className ?? ""}`}
    >
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center">
        <GrainTitle titleRef={titleRef} text={title} />

        <motion.div {...appear(24, 0)} className="flex max-w-full items-center gap-[0.5rem] rounded-full bg-card px-[0.875rem] py-[0.375rem] text-card-foreground shadow-xs">
          <img
            src="https://storage.googleapis.com/webild/users/user_3NFSNfcKO0viL3qiC1n0Umz7X7k/uploaded-1796850689309-wo4j3cd9.png"
            alt="LUMEN. logo"
            className="h-4 w-auto object-contain mix-blend-multiply dark:invert"
          />
          <p className="truncate text-[length:var(--text-label)] font-medium leading-[1.5]">LUMEN. – Ötletekből érték.</p>
        </motion.div>

        <div className="relative mt-[clamp(1.25rem,2.4vw,2rem)] flex flex-col items-center">
          <motion.img
            {...appear(24, 0.08)}
            src="https://storage.googleapis.com/webild/users/user_3NFSNfcKO0viL3qiC1n0Umz7X7k/uploaded-1796850689309-wo4j3cd9.png"
            alt="Lumen Logo"
            className="h-10 md:h-14 w-auto mb-3 object-contain mix-blend-multiply dark:invert"
          />
          <h1
            ref={titleRef}
            className="max-w-[14em] text-[length:var(--text-display)] font-light leading-[1.1] tracking-[var(--heading-tracking)]"
          >
            {title}
          </h1>
        </div>

        {description && (
          <motion.p {...appear(48, 0.45)} className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
            {description}
          </motion.p>
        )}

        {(primaryButton || secondaryButton) && (
          <motion.div {...appear(48, 0.6)} className="mt-[clamp(1.75rem,3.4vw,3rem)] flex flex-wrap items-center justify-center gap-x-[1rem] gap-y-[1.25rem]">
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary btn-lg">
                {primaryButton.text}
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary btn-lg bg-card">
                {secondaryButton.text}
              </a>
            )}
          </motion.div>
        )}
      </div>

      {/* Hero Board Frame */}
      <div className="relative mx-auto mt-[clamp(3rem,5vw,4.5rem)] w-[var(--container)]">
        <motion.div
          data-hero-board
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.01, delay: introDelay + 0.8 }}
          className="rounded-[var(--radius-card)] bg-card p-[clamp(0.375rem,1vw,0.75rem)] shadow-sm"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, clipPath: "inset(6% 6% 6% 6% round 16px)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)" }}
            transition={{ ...calm, delay: introDelay + 0.8 }}
            className="aspect-[16/9] overflow-hidden rounded-[var(--radius-image)]"
          >
            <MotionMedia
              src="https://img.b2bpic.net/free-photo/people-working-office_23-2147727679.jpg"
              alt="People working in office"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              style={{ y: imageY, scale: 1.08 }}
              className="size-full object-cover"
            />
          </motion.div>
        </motion.div>

        {/* Floating KPI Cards */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: introDelay + 1.2 }}
          className="absolute -bottom-6 left-6 z-10 hidden sm:flex items-center gap-3 rounded-[var(--radius-image)] bg-card/90 p-4 shadow-lg backdrop-blur-md border border-border/50"
        >
          <span className="flex size-3 rounded-full bg-accent" />
          <div>
            <p className="font-semibold text-[length:var(--text-body)]">100% Stratégia</p>
            <p className="text-[length:var(--text-small)] text-muted-foreground">Tudatos és mérhető növekedés</p>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: introDelay + 1.35 }}
          className="absolute -top-6 right-6 z-10 hidden md:flex items-center gap-3 rounded-[var(--radius-image)] bg-card/90 p-4 shadow-lg backdrop-blur-md border border-border/50"
        >
          <span className="text-xl">✨</span>
          <div>
            <p className="font-semibold text-[length:var(--text-body)]">Prémium Megjelenés</p>
            <p className="text-[length:var(--text-small)] text-muted-foreground">Egyedi vizuális identitás</p>
          </div>
        </motion.div>
      </div>

      {/* Tags footer row */}
      {tags && tags.length > 0 && (
        <div className="mx-auto mt-[clamp(2.5rem,4vw,3.5rem)] flex w-[var(--container)] flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-6 border-t border-border/60 text-[length:var(--text-small)] text-muted-foreground">
          {tags.map((tag, i) => (
            <div key={tag} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
              <span className="font-medium tracking-wide uppercase">{tag}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
