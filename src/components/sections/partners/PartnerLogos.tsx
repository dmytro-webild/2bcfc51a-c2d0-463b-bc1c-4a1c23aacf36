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

// All 31 Authorized Partner & Brand Logos (Color-Accurate to Document, No Product Descriptions)
const PARTNERS: Partner[] = [
  {
    name: "KLJ GROUP",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1">
        <svg viewBox="0 0 100 55" className="h-9 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,5 88,25 88,52 50,70 12,52 12,25" stroke="#0072bc" strokeWidth="6" fill="none" />
          <text x="50" y="42" textAnchor="middle" fill="#0072bc" fontSize="24" fontWeight="900" fontFamily="sans-serif">KLJ</text>
        </svg>
        <span className="font-extrabold text-[0.75rem] tracking-wider text-[#0072bc]">KLJ GROUP</span>
      </div>
    )
  },
  {
    name: "RYMBAL",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1">
        <svg viewBox="0 0 140 45" className="h-9 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 35 L45 10 L60 22 L30 45 Z" fill="#e30613" />
          <path d="M40 10 L105 35 L90 40 L30 18 Z" fill="#333333" />
          <circle cx="112" cy="12" r="3" stroke="#333333" strokeWidth="1" fill="none" />
          <text x="111" y="14" textAnchor="middle" fill="#333333" fontSize="4" fontWeight="bold">R</text>
        </svg>
        <span className="font-bold text-[0.85rem] tracking-[0.2em] text-[#111827]">RYMBAL</span>
      </div>
    )
  },
  {
    name: "PASS MICRONS",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1">
        <svg viewBox="0 0 100 45" className="h-9 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,5 82,42 18,42" stroke="#009bda" strokeWidth="4" fill="none" />
          <line x1="28" y1="28" x2="72" y2="28" stroke="#009bda" strokeWidth="3" />
          <text x="50" y="24" textAnchor="middle" fill="#009bda" fontSize="8" fontWeight="bold" letterSpacing="1">MICRONS</text>
        </svg>
        <span className="font-extrabold text-[0.75rem] tracking-wider text-[#009bda]">PASS MICRONS</span>
      </div>
    )
  },
  {
    name: "APAR",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <svg viewBox="0 0 44 44" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="5" width="13" height="13" fill="#f37021" transform="rotate(45 11.5 11.5)" />
          <rect x="23" y="5" width="13" height="13" fill="#f37021" transform="rotate(45 29.5 11.5)" />
          <rect x="5" y="23" width="13" height="13" fill="#f37021" transform="rotate(45 11.5 29.5)" />
          <rect x="23" y="23" width="13" height="13" fill="#f37021" transform="rotate(45 29.5 29.5)" />
        </svg>
        <span className="font-sans font-bold text-[1.25rem] tracking-widest text-[#111827]">APAR</span>
      </div>
    )
  },
  {
    name: "AJANTA GROUP",
    logo: (
      <div className="flex flex-col items-center justify-center gap-0.5">
        <svg viewBox="0 0 60 38" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 5 C 15 5, 10 20, 20 32 C 30 42, 45 35, 45 20 C 45 10, 35 5, 30 5 Z" fill="#00a896" />
          <circle cx="38" cy="14" r="4" fill="#0284c7" />
        </svg>
        <span className="font-extrabold text-[0.75rem] tracking-wider text-[#0072bc]">AJANTA</span>
        <span className="font-semibold text-[0.5rem] tracking-widest text-[#0072bc]">GROUP</span>
      </div>
    )
  },
  {
    name: "MICROLITE",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1">
        <svg viewBox="0 0 80 38" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="40" cy="19" rx="36" ry="16" stroke="#c59b27" strokeWidth="3" fill="none" />
          <polygon points="40,7 54,19 40,31 26,19" fill="#c59b27" />
          <circle cx="40" cy="19" r="3" fill="#ffffff" />
        </svg>
        <span className="font-bold text-[0.8rem] tracking-widest text-[#c59b27]">MICROLITE</span>
      </div>
    )
  },
  {
    name: "Chopra's",
    logo: (
      <div className="flex items-center justify-center">
        <div className="rounded-full border-2 border-[#d9232a] px-4 py-1 text-center bg-[#d9232a]/5">
          <span className="font-serif italic font-extrabold text-[1.1rem] text-[#d9232a]">Chopra's<sup>®</sup></span>
        </div>
      </div>
    )
  },
  {
    name: "WITMANS INDUSTRIES",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1">
        <svg viewBox="0 0 50 35" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M25 4 C15 14, 10 24, 25 35 C40 24, 35 14, 25 4 Z" fill="#005ba3" />
          <path d="M25 14 C20 19, 18 24, 25 30 C32 24, 30 19, 25 14 Z" fill="#60a5fa" />
        </svg>
        <span className="font-bold text-[0.55rem] tracking-wider text-[#005ba3] uppercase">WITMANS INDUSTRIES PVT. LTD.</span>
      </div>
    )
  },
  {
    name: "LG Chem",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c61654] text-white font-bold shrink-0">
          <svg viewBox="0 0 30 30" className="h-5 w-5" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="9" cy="9" r="2" fill="currentColor" />
            <path d="M9 14 V21 H20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="font-bold text-[1.15rem] text-[#374151]">LG Chem</span>
      </div>
    )
  },
  {
    name: "LOTTE",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e30613] text-white shrink-0">
          <span className="font-serif italic font-bold text-[1.15rem] leading-none">l</span>
        </div>
        <span className="font-extrabold tracking-widest text-[1.15rem] text-[#e30613]">LOTTE</span>
      </div>
    )
  },
  {
    name: "apcotex",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="20,4 38,36 2,36" fill="#009bda" />
          <path d="M12 25 Q 20 14, 36 20" stroke="#00a896" strokeWidth="4" fill="none" />
        </svg>
        <span className="font-serif font-extrabold text-[1.2rem] lowercase tracking-tight text-[#d9232a]">apcotex</span>
      </div>
    )
  },
  {
    name: "Himadri",
    logo: (
      <div className="flex flex-col items-center justify-center gap-0.5">
        <svg viewBox="0 0 60 35" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 18 L10 5 C 5 15, 15 25, 30 18 Z" fill="#c61654" />
          <path d="M30 18 L50 5 C 55 15, 45 25, 30 18 Z" fill="#f37021" />
          <path d="M30 18 L10 32 C 5 22, 15 12, 30 18 Z" fill="#92278f" />
          <path d="M30 18 L50 32 C 55 22, 45 12, 30 18 Z" fill="#eab308" />
        </svg>
        <span className="font-sans font-bold text-[0.95rem] text-[#0072bc]">Himadri</span>
      </div>
    )
  },
  {
    name: "PCBL",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <svg viewBox="0 0 45 38" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="10,34 5,18 15,8 25,8 35,18 30,34" stroke="#92278f" strokeWidth="3" fill="none" />
          <circle cx="38" cy="10" r="3" stroke="#84cc16" strokeWidth="2" fill="none" />
        </svg>
        <span className="font-black text-[1.25rem] tracking-wider text-[#92278f]">PCBL</span>
      </div>
    )
  },
  {
    name: "SUDARSHAN",
    logo: (
      <div className="flex flex-col items-center justify-center gap-0.5">
        <svg viewBox="0 0 60 28" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 22 C 5 22, 5 8, 20 8 C 35 8, 45 22, 50 12" stroke="url(#sudarshanGrad)" strokeWidth="5" strokeLinecap="round" fill="none" />
          <circle cx="20" cy="4" r="3" fill="#00a896" />
          <defs>
            <linearGradient id="sudarshanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00a896" />
              <stop offset="100%" stopColor="#e30613" />
            </linearGradient>
          </defs>
        </svg>
        <span className="font-extrabold text-[0.8rem] tracking-widest text-[#e30613]">SUDARSHAN</span>
      </div>
    )
  },
  {
    name: "Pidilite",
    logo: (
      <div className="flex flex-col items-center justify-center gap-0.5">
        <svg viewBox="0 0 80 28" className="h-6 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 22 Q 40 8, 70 22" stroke="#005ba3" strokeWidth="3" fill="none" />
          <circle cx="40" cy="10" r="5" fill="#fdb913" />
        </svg>
        <span className="font-sans font-bold text-[1.1rem] text-[#005ba3]">Pidilite</span>
      </div>
    )
  },
  {
    name: "Reliance Industries Limited",
    logo: (
      <div className="flex flex-col items-center justify-center text-center">
        <svg viewBox="0 0 40 26" className="h-6 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 4 C 10 4, 5 14, 20 26 C 35 14, 30 4, 20 4 Z" stroke="#b89737" strokeWidth="3" fill="none" />
          <circle cx="20" cy="13" r="3.5" fill="#b89737" />
        </svg>
        <span className="font-serif font-bold text-[0.95rem] leading-none text-[#111827]">Reliance</span>
        <span className="font-sans text-[0.5rem] tracking-wider text-[#4b5563]">Industries Limited</span>
      </div>
    )
  },
  {
    name: "FINERCHEM",
    logo: (
      <div className="flex flex-col items-center justify-center gap-0.5">
        <div className="border-l-4 border-t-4 border-[#e44825] pl-2 pt-0.5">
          <span className="font-extrabold text-[0.95rem] tracking-wider text-[#e44825]">FINERCHEM</span>
        </div>
        <span className="font-mono text-[0.4rem] tracking-widest text-[#e44825]">BREATHING CHEMISTRY</span>
      </div>
    )
  },
  {
    name: "NOCIL LIMITED",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1">
        <div className="flex items-center justify-center rounded border border-[#0072bc] px-2.5 py-0.5 bg-[#0072bc]/10">
          <span className="font-mono font-bold text-[0.65rem] text-[#0072bc]">NOCIL</span>
        </div>
        <span className="font-serif font-bold text-[0.75rem] tracking-wider text-[#111827]">NOCIL LIMITED</span>
      </div>
    )
  },
  {
    name: "Relflex STYLAMER SBR",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#b89737] text-white shrink-0">
          <span className="font-serif font-bold text-[0.9rem]">R</span>
        </div>
        <div className="flex flex-col">
          <span className="font-sans font-bold text-[1rem] leading-none text-[#111827]">Relflex</span>
          <span className="font-mono text-[0.45rem] tracking-wider text-[#6b7280]">STYLAMER SBR</span>
        </div>
      </div>
    )
  },
  {
    name: "MADHU SILICA",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1">
        <svg viewBox="0 0 50 32" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="25,3 47,30 3,30" stroke="#008fd5" strokeWidth="4" fill="none" />
          <circle cx="25" cy="20" r="5" fill="#008fd5" />
        </svg>
        <span className="font-bold text-[0.75rem] tracking-wider text-[#111827]">MADHU SILICA</span>
      </div>
    )
  },
  {
    name: "WACKER",
    logo: (
      <div className="border-2 border-[#18181b] bg-white px-3 py-1 text-center rounded-sm">
        <span className="font-serif font-extrabold text-[1rem] tracking-widest text-[#18181b]">WACKER</span>
      </div>
    )
  },
  {
    name: "Godrej",
    logo: (
      <div className="flex items-center justify-center">
        <span className="font-serif italic font-extrabold text-[1.4rem] text-[#a4238e]">Godrej</span>
      </div>
    )
  },
  {
    name: "NIMBASIA STABILIZERS",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <svg viewBox="0 0 40 32" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="18" r="6" fill="#0072bc" />
          <circle cx="28" cy="10" r="4.5" fill="#60a5fa" />
          <circle cx="28" cy="24" r="3.5" fill="#0072bc" />
          <line x1="12" y1="18" x2="28" y2="10" stroke="#0072bc" strokeWidth="2" />
          <line x1="12" y1="18" x2="28" y2="24" stroke="#0072bc" strokeWidth="2" />
        </svg>
        <div className="flex flex-col">
          <span className="font-bold text-[0.75rem] leading-none text-[#0072bc]">NIMBASIA</span>
          <span className="font-mono text-[0.45rem] tracking-widest text-[#6b7280]">STABILIZERS</span>
        </div>
      </div>
    )
  },
  {
    name: "Supreme",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded bg-[#0284c7] text-white shrink-0">
          <span className="font-bold text-[0.9rem]">S</span>
        </div>
        <span className="font-extrabold text-[1.05rem] tracking-wide text-[#0072bc]">Supreme</span>
      </div>
    )
  },
  {
    name: "LCY Chemical Corp",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <svg viewBox="0 0 35 35" className="h-7 w-7" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="27" height="27" rx="4" fill="#00a896" />
          <path d="M11 11 L23 11 L23 23" stroke="white" strokeWidth="3" fill="none" />
        </svg>
        <span className="font-bold text-[0.85rem] tracking-tight text-[#00a896]">LCY CHEMICAL</span>
      </div>
    )
  },
  {
    name: "TSRC",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-sm bg-[#e30613] text-white shrink-0">
          <span className="font-mono font-black text-[0.9rem]">T</span>
        </div>
        <span className="font-black text-[1.1rem] tracking-widest text-[#e30613]">TSRC</span>
      </div>
    )
  },
  {
    name: "BASF",
    logo: (
      <div className="bg-[#004a96] px-3.5 py-1 rounded-sm text-center">
        <span className="font-sans font-black text-[1.05rem] tracking-wider text-white">BASF</span>
      </div>
    )
  },
  {
    name: "Kumho Petrochemical",
    logo: (
      <div className="flex items-center justify-center gap-1.5">
        <svg viewBox="0 0 30 30" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="15,2 28,15 15,28 2,15" fill="#e30613" />
        </svg>
        <span className="font-bold text-[0.75rem] tracking-tight text-[#e30613]">KUMHO PETROCHEMICAL</span>
      </div>
    )
  },
  {
    name: "Mitsui Chemicals",
    logo: (
      <div className="flex items-center justify-center gap-1.5">
        <svg viewBox="0 0 35 30" className="h-6 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 24 L14 6 L24 24 L32 10" stroke="#005ba3" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
        <span className="font-sans font-bold text-[0.85rem] text-[#005ba3]">Mitsui Chemicals</span>
      </div>
    )
  },
  {
    name: "LANXESS",
    logo: (
      <div className="flex items-center justify-center gap-1.5">
        <div className="h-6 w-1.5 bg-[#e30613]" />
        <span className="font-extrabold text-[1.05rem] tracking-wider text-[#e30613]">LANXESS</span>
      </div>
    )
  },
  {
    name: "SIBUR",
    logo: (
      <div className="flex items-center justify-center gap-1.5">
        <svg viewBox="0 0 30 30" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 3 C 25 3, 27 15, 15 27 C 3 15, 5 3, 15 3 Z" fill="#00a896" />
          <path d="M15 8 L15 22" stroke="white" strokeWidth="2" />
        </svg>
        <span className="font-black text-[1rem] tracking-widest text-[#00a896]">SIBUR</span>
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
  title = "Our Authorized Partners & Brand Portfolio",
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

        {/* 31 Brand Logos Grid with High Contrast White Cards for Accurate Colors */}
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
                delay: reduce ? 0 : (index % 12) * 0.03
              }}
              className="group relative flex h-28 lg:h-32 w-full items-center justify-center p-3 bg-white/95 border border-slate-200/90 rounded-[calc(var(--radius-card)*0.75)] shadow-sm transition-all duration-300 hover:bg-white hover:border-sky-400 hover:shadow-md hover:scale-[1.02]"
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
