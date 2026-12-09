import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&w=800`;

type Member = { name: string; role: string; imageSrc: string; imageAlt?: string };

type TeamTintPortraitsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Member[];
  ariaLabel?: string;
  className?: string;
};

const TeamTintPortraits = ({
  tag = "Team",
  title = "The people behind the models",
  description,
  items = [
    { name: "Lucia Ferreira", role: "Founder", imageSrc: photo(1239291) },
    { name: "Jonas Reid", role: "Research", imageSrc: photo(220453) },
    { name: "Mara Voss", role: "Engineering", imageSrc: photo(1036623) },
    { name: "Priya Nair", role: "Data", imageSrc: photo(7006690) },
  ],
  ariaLabel,
  className,
}: TeamTintPortraitsProps) => (
  <section data-drift="hero" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
    <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
      <div className="flex flex-col gap-4">
        {tag && (
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            {tag}
          </BlurReveal>
        )}
        <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
        {description && (
          <BlurReveal as="p" delay={0.15} className="max-w-[22.5rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            {description}
          </BlurReveal>
        )}
      </div>
      <ul className="grid grid-cols-2 gap-x-1.5 gap-y-10 lg:grid-cols-4">
        {items.map((item, index) => (
          <li key={index} className="flex min-w-0 flex-col gap-4">
            <div className="relative">
              <ImageScrollParallax
                imageSrc={item.imageSrc}
                imageAlt={item.imageAlt ?? item.name}
                strength={index % 2 === 0 ? 0.08 : 0.2}
                className="isolate aspect-[4/5] rounded-none bg-[radial-gradient(120%_90%_at_70%_20%,color-mix(in_srgb,var(--accent)_70%,white),color-mix(in_srgb,var(--accent)_45%,var(--deep))_45%,var(--deep))] [&_img]:object-[50%_30%] [&_img]:mix-blend-multiply [&_img]:brightness-90 [&_img]:contrast-[1.4] [&_img]:grayscale"
              />
              <p aria-hidden="true" className="absolute bottom-3 left-3.5 font-mono text-[length:var(--text-label)] text-white/80">{`[ ${pad(index + 1)} ]`}</p>
            </div>
            <BlurReveal delay={(index % 4) * 0.1} className="flex flex-col gap-1 border-t border-border pt-3">
              <p className="text-[length:var(--text-body-lg)] font-light [overflow-wrap:anywhere]">{item.name}</p>
              <p className="text-[length:var(--text-small)] text-muted-foreground [overflow-wrap:anywhere]">{item.role}</p>
            </BlurReveal>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default TeamTintPortraits;
