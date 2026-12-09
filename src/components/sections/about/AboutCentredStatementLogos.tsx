import { useRef, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Logo = { name: string; logoSrc?: string };

type AboutCentredStatementLogosProps = {
  label?: string;
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  facilityBadge?: string;
  facilityAddress?: string;
  items?: Logo[];
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const AboutCentredStatementLogos = ({ label, title, description, imageSrc, imageAlt, facilityBadge, facilityAddress, items = [], ariaLabel, className }: AboutCentredStatementLogosProps) => {
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLUListElement>(null);
  const shown = useInView(gridRef, { margin: "0px 0px -30% 0px" });
  const logos = items.slice(0, 5);
  const odd = logos.length > 1 && logos.length % 2 === 1;

  return (
    <section data-particle="overview" aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {label && <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">{label}</p>}
        <TerminalTitleSweep
          text={title}
          className={cn("max-w-[16em] text-[length:var(--text-h1)] leading-none tracking-[-0.05em] text-balance", label && "mt-[clamp(0.75rem,1.4vw,1.25rem)]")}
        />
        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "" }}
            transition={{ duration: 0.9, ease: EXPO_OUT, delay: 0.2 }}
            className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[46rem] whitespace-pre-line text-[length:var(--text-body)] leading-[1.55] tracking-[0.02em] text-muted-foreground text-pretty"
          >
            {description}
          </motion.p>
        )}

        {imageSrc && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EXPO_OUT, delay: 0.3 }}
            className="mt-[clamp(2.5rem,5vw,4rem)] w-full max-w-[54rem]"
          >
            <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-border/50 bg-card/60 p-2 shadow-2xl backdrop-blur-sm group">
              <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-[calc(var(--radius-card)-0.25rem)]">
                <Media
                  src={imageSrc}
                  alt={imageAlt ?? title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-85 pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 text-left pointer-events-none">
                  <div>
                    {facilityBadge && (
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">{facilityBadge}</p>
                    )}
                    {facilityAddress && (
                      <p className="text-sm font-medium text-foreground">{facilityAddress}</p>
                    )}
                  </div>
                  <div className="rounded-full bg-background/85 px-3.5 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur-md border border-border/60 shadow-md">
                    Agra Head Office Hub
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {logos.length > 0 && (
        <div
          className="relative mx-auto mt-[clamp(3rem,7vw,6rem)] w-[var(--container)] lg:w-[min(100%-2*var(--gutter),calc(var(--cols)*14rem))]"
          style={{ "--cols": logos.length } as CSSProperties}
        >
          <ul ref={gridRef} className={cn("grid gap-4 border-0 border-none outline-none ring-0 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]", logos.length === 1 ? "grid-cols-1" : "grid-cols-2")}>
            {logos.map((item, i) => (
              <li key={`${i}-${item.name}`} className={cn("relative flex items-center justify-center border-0 border-none outline-none ring-0 bg-card/60 rounded-[var(--radius-card)] p-[12%] @container shadow-none [border:none] [box-shadow:none]", logos.length === 1 ? "aspect-[2/1] lg:aspect-square" : "aspect-square")} style={{ border: "none", outline: "none", boxShadow: "none" }}>
                <motion.div
                  className="flex h-full w-full items-center justify-center border-0 border-none outline-none ring-0"
                  initial={reduce ? false : { opacity: 0.3, filter: "grayscale(1)" }}
                  animate={reduce || shown ? { opacity: 1, filter: "grayscale(0)" } : { opacity: 0.3, filter: "grayscale(1)" }}
                  transition={{ duration: 2.4, ease: EXPO_OUT, delay: shown ? i * 0.1 : 0 }}
                >
                  {item.logoSrc ? (
                    <Media src={item.logoSrc} alt={item.name} loading="lazy" decoding="async" className="max-h-[65%] max-w-[85%] object-contain border-0 border-none outline-none ring-0 [border:none]" />
                  ) : (
                    <p className="text-center text-[length:min(var(--text-h3),14cqw)] leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere]">{item.name}</p>
                  )}
                </motion.div>
              </li>
            ))}
            {odd && (
              <li aria-hidden="true" className="relative aspect-square border-0 lg:hidden">
              </li>
            )}
          </ul>
        </div>
      )}
    </section>
  );
};

export default AboutCentredStatementLogos;
