import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Partner = {
  name: string;
  logo: React.ReactNode;
};

// High-fidelity, color-accurate brand logos for all 31 partners styled for dark background
const PARTNERS: Partner[] = [
  {
    name: "KLJ GROUP",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1.5">
        <svg viewBox="0 0 100 60" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,5 85,25 85,55 50,75 15,55 15,25" transform="scale(0.7) translate(21, 5)" stroke="#38bdf8" strokeWidth="6" fill="none" />
          <text x="50" y="38" textAnchor="middle" fill="#38bdf8" fontSize="22" fontWeight="800" fontFamily="sans-serif">KLJ</text>
        </svg>
        <span className="font-extrabold text-[0.75rem] tracking-wider text-[#38bdf8]">KLJ GROUP</span>
      </div>
    )
  },
  {
    name: "RYMBAL",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1.5">
        <svg viewBox="0 0 140 45" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 35 L45 10 L60 22 L30 45 Z" fill="#ef4444" />
          <path d="M40 10 L105 35 L90 40 L30 18 Z" fill="#9ca3af" />
          <circle cx="112" cy="12" r="3" stroke="#9ca3af" strokeWidth="1" fill="none" />
          <text x="111" y="14" textAnchor="middle" fill="#9ca3af" fontSize="4" fontWeight="bold">R</text>
        </svg>
        <span className="font-bold text-[0.85rem] tracking-[0.2em] text-foreground">RYMBAL</span>
      </div>
    )
  },
  {
    name: "PASS MICRONS",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1">
        <svg viewBox="0 0 100 45" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,5 80,40 20,40" stroke="#0ea5e9" strokeWidth="4" fill="none" />
          <line x1="30" y1="28" x2="70" y2="28" stroke="#0ea5e9" strokeWidth="3" />
        </svg>
        <span className="font-mono text-[0.55rem] tracking-widest text-muted-foreground">MICRONS</span>
        <span className="font-extrabold text-[0.75rem] tracking-wider text-[#0ea5e9]">PASS MICRONS</span>
      </div>
    )
  },
  {
    name: "APAR",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="14" height="14" fill="#f97316" transform="rotate(45 11 11)" />
          <rect x="22" y="4" width="14" height="14" fill="#f97316" transform="rotate(45 29 11)" />
          <rect x="4" y="22" width="14" height="14" fill="#f97316" transform="rotate(45 11 29)" />
          <rect x="22" y="22" width="14" height="14" fill="#f97316" transform="rotate(45 29 29)" />
        </svg>
        <span className="font-sans font-bold text-[1.2rem] tracking-widest text-foreground">APAR</span>
      </div>
    )
  },
  {
    name: "AJANTA GROUP",
    logo: (
      <div className="flex flex-col items-center justify-center gap-0.5">
        <svg viewBox="0 0 60 40" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 5 C 15 5, 10 20, 20 32 C 30 42, 45 35, 45 20 C 45 10, 35 5, 30 5 Z" fill="#06b6d4" />
          <circle cx="38" cy="14" r="4" fill="#0284c7" />
        </svg>
        <span className="font-extrabold text-[0.75rem] tracking-wider text-[#38bdf8]">AJANTA</span>
        <span className="font-semibold text-[0.55rem] tracking-widest text-[#38bdf8]">GROUP</span>
      </div>
    )
  },
  {
    name: "MICROLITE",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1">
        <svg viewBox="0 0 80 40" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="40" cy="20" rx="35" ry="16" stroke="#eab308" strokeWidth="3" fill="none" />
          <polygon points="40,8 54,20 40,32 26,20" fill="#eab308" />
          <circle cx="40" cy="20" r="3" fill="#181a1c" />
        </svg>
        <span className="font-bold text-[0.8rem] tracking-widest text-[#eab308]">MICROLITE</span>
      </div>
    )
  },
  {
    name: "Chopra's",
    logo: (
      <div className="flex items-center justify-center">
        <div className="rounded-full border border-[#ef4444]/60 px-4 py-1 text-center bg-[#ef4444]/10">
          <span className="font-serif italic font-bold text-[1rem] text-[#ef4444]">Chopra's<sup>®</sup></span>
        </div>
      </div>
    )
  },
  {
    name: "WITMANS INDUSTRIES",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1">
        <svg viewBox="0 0 50 40" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M25 5 C15 15, 10 25, 25 38 C40 25, 35 15, 25 5 Z" fill="#3b82f6" />
          <path d="M25 15 C20 20, 18 26, 25 32 C32 26, 30 20, 25 15 Z" fill="#93c5fd" />
        </svg>
        <span className="font-bold text-[0.6rem] tracking-wider text-[#60a5fa]">WITMANS INDUSTRIES</span>
      </div>
    )
  },
  {
    name: "LG Chem",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ec4899] text-white font-bold">
          <svg viewBox="0 0 30 30" className="h-5 w-5" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="9" cy="9" r="2" fill="currentColor" />
            <path d="M9 14 V21 H20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="font-bold text-[1.1rem] text-foreground">LG Chem</span>
      </div>
    )
  },
  {
    name: "LOTTE",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ef4444] text-white">
          <span className="font-serif italic font-bold text-[1.1rem] leading-none">l</span>
        </div>
        <span className="font-extrabold tracking-widest text-[1.1rem] text-[#ef4444]">LOTTE</span>
      </div>
    )
  },
  {
    name: "apcotex",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="20,5 38,35 2,35" fill="#0284c7" />
          <path d="M12 25 Q 20 15, 35 20" stroke="#14b8a6" strokeWidth="4" fill="none" />
        </svg>
        <span className="font-extrabold text-[1.15rem] lowercase tracking-tight text-[#f87171]">apcotex</span>
      </div>
    )
  },
  {
    name: "Himadri",
    logo: (
      <div className="flex flex-col items-center justify-center gap-0.5">
        <svg viewBox="0 0 60 40" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 20 L10 5 C 5 15, 15 25, 30 20 Z" fill="#ec4899" />
          <path d="M30 20 L50 5 C 55 15, 45 25, 30 20 Z" fill="#f97316" />
          <path d="M30 20 L10 35 C 5 25, 15 15, 30 20 Z" fill="#a855f7" />
          <path d="M30 20 L50 35 C 55 25, 45 15, 30 20 Z" fill="#eab308" />
        </svg>
        <span className="font-sans font-semibold text-[0.9rem] text-[#38bdf8]">Himadri</span>
      </div>
    )
  },
  {
    name: "PCBL",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <svg viewBox="0 0 45 40" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="10,35 5,20 15,10 25,10 35,20 30,35" stroke="#c084fc" strokeWidth="2.5" fill="none" />
          <circle cx="38" cy="12" r="3" stroke="#a3e635" strokeWidth="2" fill="none" />
        </svg>
        <span className="font-extrabold text-[1.2rem] tracking-wider text-[#c084fc]">PCBL</span>
      </div>
    )
  },
  {
    name: "SUDARSHAN",
    logo: (
      <div className="flex flex-col items-center justify-center gap-0.5">
        <svg viewBox="0 0 60 30" className="h-6 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 25 C 5 25, 5 10, 20 10 C 35 10, 45 25, 50 15" stroke="url(#sudarshanGradDark)" strokeWidth="5" strokeLinecap="round" fill="none" />
          <circle cx="20" cy="5" r="3" fill="#14b8a6" />
          <defs>
            <linearGradient id="sudarshanGradDark" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
        </svg>
        <span className="font-extrabold text-[0.75rem] tracking-widest text-[#f97316]">SUDARSHAN</span>
      </div>
    )
  },
  {
    name: "Pidilite",
    logo: (
      <div className="flex flex-col items-center justify-center gap-0.5">
        <svg viewBox="0 0 80 30" className="h-5 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 25 Q 40 10, 70 25" stroke="#38bdf8" strokeWidth="3" fill="none" />
          <circle cx="40" cy="12" r="5" fill="#facc15" />
        </svg>
        <span className="font-sans font-bold text-[1.05rem] text-foreground">Pidilite</span>
      </div>
    )
  },
  {
    name: "Reliance Industries",
    logo: (
      <div className="flex flex-col items-center justify-center gap-0.5 text-center">
        <svg viewBox="0 0 40 30" className="h-5 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 5 C 10 5, 5 15, 20 28 C 35 15, 30 5, 20 5 Z" stroke="#eab308" strokeWidth="3" fill="none" />
          <circle cx="20" cy="15" r="4" fill="#eab308" />
        </svg>
        <span className="font-serif font-bold text-[0.95rem] leading-none text-foreground">Reliance</span>
        <span className="font-sans text-[0.5rem] tracking-wider text-muted-foreground">Industries Limited</span>
      </div>
    )
  },
  {
    name: "FINERCHEM",
    logo: (
      <div className="flex flex-col items-center justify-center gap-0.5">
        <div className="border-l-4 border-t-4 border-[#ef4444] pl-2 pt-0.5">
          <span className="font-extrabold text-[1rem] tracking-wider text-[#ef4444]">FINERCHEM</span>
        </div>
        <span className="font-mono text-[0.4rem] tracking-widest text-[#f87171]">BREATHING CHEMISTRY</span>
      </div>
    )
  },
  {
    name: "NOCIL LIMITED",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1">
        <div className="flex items-center justify-center rounded border border-[#38bdf8] px-2 py-0.5 bg-[#38bdf8]/10">
          <span className="font-mono font-bold text-[0.6rem] text-[#38bdf8]">NOCIL</span>
        </div>
        <span className="font-serif font-bold text-[0.75rem] tracking-wider text-foreground">NOCIL LIMITED</span>
      </div>
    )
  },
  {
    name: "Relflex",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eab308] text-black">
          <span className="font-serif font-bold text-[0.9rem]">R</span>
        </div>
        <div className="flex flex-col">
          <span className="font-sans font-bold text-[1rem] leading-none text-foreground">Relflex</span>
          <span className="font-mono text-[0.45rem] tracking-wider text-muted-foreground">STYLAMER SBR</span>
        </div>
      </div>
    )
  },
  {
    name: "MADHU SILICA",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1">
        <svg viewBox="0 0 50 35" className="h-6 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="25,3 47,32 3,32" stroke="#38bdf8" strokeWidth="4" fill="none" />
          <circle cx="25" cy="22" r="6" fill="#f8fafc" />
        </svg>
        <span className="font-bold text-[0.7rem] tracking-wider text-foreground">MADHU SILICA</span>
      </div>
    )
  },
  {
    name: "WACKER",
    logo: (
      <div className="border border-border/80 bg-background/50 px-3.5 py-1 text-center rounded-sm">
        <span className="font-serif font-extrabold text-[1rem] tracking-widest text-foreground">WACKER</span>
      </div>
    )
  },
  {
    name: "Godrej",
    logo: (
      <div className="flex items-center justify-center">
        <span className="font-serif italic font-bold text-[1.4rem] text-[#ec4899]">Godrej</span>
      </div>
    )
  },
  {
    name: "NIMBASIA STABILIZERS",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <svg viewBox="0 0 40 35" className="h-6 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="20" r="7" fill="#38bdf8" />
          <circle cx="28" cy="12" r="5" fill="#93c5fd" />
          <circle cx="28" cy="26" r="4" fill="#38bdf8" />
          <line x1="12" y1="20" x2="28" y2="12" stroke="#38bdf8" strokeWidth="2" />
          <line x1="12" y1="20" x2="28" y2="26" stroke="#38bdf8" strokeWidth="2" />
        </svg>
        <div className="flex flex-col">
          <span className="font-bold text-[0.75rem] leading-none text-[#38bdf8]">NIMBASIA</span>
          <span className="font-mono text-[0.45rem] tracking-widest text-muted-foreground">STABILIZERS</span>
        </div>
      </div>
    )
  },
  {
    name: "Supreme",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded bg-[#0284c7] text-white">
          <span className="font-bold text-[0.9rem]">S</span>
        </div>
        <span className="font-extrabold text-[1.05rem] tracking-wide text-[#38bdf8]">Supreme</span>
      </div>
    )
  },
  {
    name: "LCY Chemical Corp",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <svg viewBox="0 0 35 35" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="5" width="25" height="25" rx="4" fill="#14b8a6" />
          <path d="M12 12 L23 12 L23 23" stroke="white" strokeWidth="3" fill="none" />
        </svg>
        <span className="font-bold text-[0.85rem] tracking-tight text-[#2dd4bf]">LCY CHEMICAL</span>
      </div>
    )
  },
  {
    name: "TSRC",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-sm bg-[#ef4444] text-white">
          <span className="font-mono font-black text-[0.9rem]">T</span>
        </div>
        <span className="font-black text-[1.1rem] tracking-widest text-[#f87171]">TSRC</span>
      </div>
    )
  },
  {
    name: "BASF",
    logo: (
      <div className="bg-[#0284c7] px-3.5 py-1 rounded-sm text-center">
        <span className="font-sans font-black text-[1rem] tracking-wider text-white">BASF</span>
      </div>
    )
  },
  {
    name: "Kumho Petrochemical",
    logo: (
      <div className="flex items-center justify-center gap-1.5">
        <svg viewBox="0 0 30 30" className="h-5 w-5" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="15,2 28,15 15,28 2,15" fill="#ef4444" />
        </svg>
        <span className="font-bold text-[0.75rem] tracking-tight text-[#f87171]">KUMHO PETROCHEMICAL</span>
      </div>
    )
  },
  {
    name: "Mitsui Chemicals",
    logo: (
      <div className="flex items-center justify-center gap-1.5">
        <svg viewBox="0 0 35 30" className="h-5 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 25 L15 5 L25 25 L32 10" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
        <span className="font-sans font-bold text-[0.85rem] text-[#38bdf8]">Mitsui Chemicals</span>
      </div>
    )
  },
  {
    name: "LANXESS",
    logo: (
      <div className="flex items-center justify-center gap-1.5">
        <div className="h-6 w-1.5 bg-[#ef4444]" />
        <span className="font-extrabold text-[1.05rem] tracking-wider text-[#f87171]">LANXESS</span>
      </div>
    )
  },
  {
    name: "SIBUR",
    logo: (
      <div className="flex items-center justify-center gap-1.5">
        <svg viewBox="0 0 30 30" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 3 C 25 3, 27 15, 15 27 C 3 15, 5 3, 15 3 Z" fill="#14b8a6" />
          <path d="M15 8 L15 22" stroke="white" strokeWidth="2" />
        </svg>
        <span className="font-black text-[1rem] tracking-widest text-[#2dd4bf]">SIBUR</span>
      </div>
    )
  }
];

type PartnerLogosProps = {
  label?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

export default function PartnerLogos({
  label = "Global Supply Chain Network",
  title = "Our Authorized Partners & Brand Network",
  description = "AS Polychem India LLP collaborates directly with leading national and international chemical, polymer, and synthetic rubber manufacturers to ensure reliable, high-grade material distribution.",
  ariaLabel,
  className
}: PartnerLogosProps) {
  const reduce = useReducedMotion();
  const { slow, ease } = useKitMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-50px" });

  return (
    <section
      id="partners"
      aria-label={ariaLabel ?? title}
      className={cn(
        "relative py-[var(--section-space)] text-foreground border-t border-border bg-background",
        className
      )}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-[clamp(2.5rem,5vw,4rem)]">
          {label && (
            <span className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground mb-3">
              {label}
            </span>
          )}
          <TerminalTitleSweep
            text={title}
            className="mx-auto max-w-[18em] text-balance text-center text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          />
          {description && (
            <p className="mt-[clamp(1rem,1.6vw,1.5rem)] max-w-[40rem] text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-muted-foreground text-pretty">
              {description}
            </p>
          )}
        </div>

        {/* Logos Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-[var(--gap)]"
        >
          {PARTNERS.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{
                duration: slow,
                ease,
                delay: reduce ? 0 : (index % 12) * 0.04
              }}
              className="kit-card group relative flex h-28 lg:h-32 w-full items-center justify-center p-4 border border-border/70 rounded-[calc(var(--radius-card)*0.75)] transition-all duration-300 hover:border-accent/40 hover:bg-[color-mix(in_srgb,var(--card)_80%,var(--foreground))] hover:scale-[1.02]"
            >
              <div className="flex h-full w-full items-center justify-center transition-transform duration-300 group-hover:scale-105">
                {partner.logo}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

