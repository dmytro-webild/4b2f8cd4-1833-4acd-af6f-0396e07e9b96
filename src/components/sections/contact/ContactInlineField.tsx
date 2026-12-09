"use client";

import { useId, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";
import { useSiteForm } from "@/components/kit/submitForm";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactInlineFieldProps = {
  tag?: string;
  title?: string;
  subtitle?: string;
  namePlaceholder?: string;
  emailPlaceholder?: string;
  phonePlaceholder?: string;
  messagePlaceholder?: string;
  buttonText?: string;
  successText?: string;
  errorText?: string;
  sendingText?: string;
  sendErrorText?: string;
  ariaLabel?: string;
  className?: string;
};

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function ContactInlineField({
  tag = "KAPCSOLAT",
  title = "VAN EGY ÖTLETED? VALÓSÍTSUK MEG EGYÜTT!",
  subtitle = "Legyen szó egy új márka elindításáról, meglévő vállalkozásod fejlesztéséről vagy kreatív marketingmegoldásokról, mi készen állunk az együttműködésre. Vedd fel velünk a kapcsolatot, és tegyük meg az első lépést!",
  namePlaceholder = "Név *",
  emailPlaceholder = "E-mail *",
  phonePlaceholder = "Telefonszám *",
  messagePlaceholder = "Üzenet *",
  buttonText = "KÉRJ AJÁNLATOT",
  successText = "Köszönjük az üzenetet! Hamarosan felvesszük veled a kapcsolatot.",
  errorText = "Kérjük, add meg az e-mail címedet és nevedet.",
  sendingText = "Küldés...",
  sendErrorText = "Hiba történt a küldés során. Kérjük próbáld újra.",
  ariaLabel,
  className,
}: ContactInlineFieldProps) {
  const uid = useId();
  const reduce = useReducedMotion();
  const [invalid, setInvalid] = useState(false);
  const form = useSiteForm();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const name = String(formData.get("name") ?? "").trim();
    const ok = /.+@.+\..+/.test(email) && name.length > 0;
    setInvalid(!ok);
    if (ok) form.onSubmit(event);
    else event.preventDefault();
  };

  return (
    <section id="contact" aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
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

        <MakroTitle text={title} className="max-w-[20em] text-center text-[length:var(--text-h1)] font-light leading-[1.2]" />

        {subtitle && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...spring, delay: 0.1 }}
            className="mt-4 max-w-[36rem] text-center text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
          >
            {subtitle}
          </motion.p>
        )}

        {/* Contact info grid */}
        <div className="mt-[clamp(2rem,4vw,3rem)] grid w-full max-w-[48rem] grid-cols-1 gap-4 sm:grid-cols-3">
          <a
            href="tel:+36705995864"
            className="kit-card flex flex-col items-center justify-center p-4 border border-border/50 text-center transition-all duration-300 hover:border-foreground/30 shadow-xs"
          >
            <span className="text-xl mb-1">📞</span>
            <span className="font-medium text-[length:var(--text-body)] text-foreground">+36 70 599 5864</span>
            <span className="text-[length:var(--text-small)] text-muted-foreground">Telefonszám</span>
          </a>

          <a
            href="mailto:lumen.agency@outlook.hu"
            className="kit-card flex flex-col items-center justify-center p-4 border border-border/50 text-center transition-all duration-300 hover:border-foreground/30 shadow-xs"
          >
            <span className="text-xl mb-1">✉️</span>
            <span className="font-medium text-[length:var(--text-body)] text-foreground">lumen.agency@outlook.hu</span>
            <span className="text-[length:var(--text-small)] text-muted-foreground">E-mail cím</span>
          </a>

          <a
            href="https://www.lumenbrand.net"
            target="_blank"
            rel="noopener noreferrer"
            className="kit-card flex flex-col items-center justify-center p-4 border border-border/50 text-center transition-all duration-300 hover:border-foreground/30 shadow-xs"
          >
            <span className="text-xl mb-1">🌐</span>
            <span className="font-medium text-[length:var(--text-body)] text-foreground">www.lumenbrand.net</span>
            <span className="text-[length:var(--text-small)] text-muted-foreground">Weboldal</span>
          </a>
        </div>

        {/* Contact Form Card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={spring}
          className="mt-8 w-full max-w-[48rem] rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground shadow-md"
        >
          <form
            onSubmit={submit}
            className="flex flex-col gap-[clamp(1.25rem,2.5vw,2rem)] rounded-[calc(var(--radius-card)-0.5rem)] bg-card p-[clamp(1.5rem,3vw,2.5rem)] text-card-foreground"
          >
            {form.honeypot}

            <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.5vw,2rem)] sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor={`${uid}-name`} className="text-[length:var(--text-body)] font-medium">
                  {namePlaceholder}
                </label>
                <input
                  id={`${uid}-name`}
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Kovács János"
                  disabled={form.sent}
                  className="w-full border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-foreground disabled:opacity-60"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor={`${uid}-email`} className="text-[length:var(--text-body)] font-medium">
                  {emailPlaceholder}
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder=""
                  disabled={form.sent}
                  className="w-full border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-foreground disabled:opacity-60"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor={`${uid}-phone`} className="text-[length:var(--text-body)] font-medium">
                {phonePlaceholder}
              </label>
              <input
                id={`${uid}-phone`}
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder=""
                disabled={form.sent}
                className="w-full border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-foreground disabled:opacity-60"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor={`${uid}-message`} className="text-[length:var(--text-body)] font-medium">
                {messagePlaceholder}
              </label>
              <textarea
                id={`${uid}-message`}
                name="message"
                required
                rows={4}
                placeholder="Miben segíthetünk neked?"
                disabled={form.sent}
                className="w-full resize-none border-0 border-b border-border bg-transparent pb-3 pt-1 text-[length:var(--text-body)] leading-[1.5] text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-foreground disabled:opacity-60"
              />
            </div>

            <div className="mt-2 flex flex-col gap-3">
              <button
                type="submit"
                disabled={form.sent || form.sending}
                className="btn-primary w-full btn-lg font-medium tracking-wide uppercase disabled:cursor-default disabled:opacity-60"
              >
                {form.sending ? sendingText : buttonText}
              </button>

              <p role="status" className="min-h-5 text-center text-[length:var(--text-small)] font-medium text-muted-foreground">
                {invalid ? errorText : form.sent ? successText : form.failed ? sendErrorText : ""}
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
