import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Partner = {
  name: string;
  website?: string;
  logo: React.ReactNode;
};

// All 23 Reliable Partner Brand Logos & Official Brand Font Styles
const PARTNERS: Partner[] = [
  {
    name: "KLJ Group",
    website: "https://www.kljgroup.com/",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1.5 text-center">
        <svg viewBox="0 0 100 60" className="h-10 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,4 92,25 92,52 50,73 8,52 8,25" stroke="#0072bc" strokeWidth="6" fill="none" />
          <text x="50" y="44" textAnchor="middle" fill="#0072bc" fontSize="26" fontWeight="900" fontFamily="sans-serif">KLJ</text>
        </svg>
        <span className="font-sans font-extrabold text-[0.8rem] tracking-wider text-[#0072bc]">KLJ GROUP</span>
      </div>
    )
  },
  {
    name: "Rymbal",
    website: "https://rymbal.com/",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1.5 text-center">
        <svg viewBox="0 0 120 40" className="h-9 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 32 L40 8 L55 18 L30 42 Z" fill="#e30613" />
          <path d="M35 8 L95 32 L82 38 L25 15 Z" fill="#2d3748" />
          <circle cx="102" cy="10" r="3" stroke="#2d3748" strokeWidth="0.8" fill="none" />
          <text x="102" y="12" textAnchor="middle" fill="#2d3748" fontSize="4" fontWeight="bold">R</text>
        </svg>
        <span className="font-sans font-extrabold text-[0.85rem] tracking-[0.22em] text-[#2d3748]">RYMBAL</span>
      </div>
    )
  },
  {
    name: "Pass Microns",
    website: "https://www.passmicrons.com/",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1 text-center">
        <svg viewBox="0 0 100 50" className="h-10 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="50,4 88,46 12,46" stroke="#009bda" strokeWidth="4" fill="none" />
          <line x1="22" y1="30" x2="78" y2="30" stroke="#009bda" strokeWidth="3" />
          <text x="50" y="26" textAnchor="middle" fill="#009bda" fontSize="8" fontWeight="bold" letterSpacing="1">MICRONS</text>
        </svg>
        <div className="flex items-center justify-center gap-1 font-sans font-extrabold text-[0.78rem] tracking-wider text-[#009bda]">
          <span>PASS</span>
          <span>MICRONS</span>
        </div>
      </div>
    )
  },
  {
    name: "APAR Industries",
    website: "https://apar.com/",
    logo: (
      <div className="flex items-center justify-center gap-2.5">
        <svg viewBox="0 0 44 44" className="h-9 w-9 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="5" width="13" height="13" fill="#f37021" transform="rotate(45 11.5 11.5)" />
          <rect x="23" y="5" width="13" height="13" fill="#f37021" transform="rotate(45 29.5 11.5)" />
          <rect x="5" y="23" width="13" height="13" fill="#f37021" transform="rotate(45 11.5 29.5)" />
          <rect x="23" y="23" width="13" height="13" fill="#f37021" transform="rotate(45 29.5 29.5)" />
        </svg>
        <span className="font-sans font-bold text-[1.4rem] tracking-widest text-[#111827]">APAR</span>
      </div>
    )
  },
  {
    name: "Ajanta Group – Ajanta Polymers Ltd.",
    website: "https://www.ajantagroup.in/ajanta-polymers-limited.html",
    logo: (
      <div className="flex flex-col items-center justify-center gap-0.5 text-center">
        <svg viewBox="0 0 50 36" className="h-9 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M25 4 C 12 4, 8 18, 18 30 C 28 40, 42 32, 42 18 C 42 8, 32 4, 25 4 Z" fill="#00a896" />
          <circle cx="34" cy="12" r="4.5" fill="#0284c7" />
        </svg>
        <span className="font-sans font-extrabold text-[0.85rem] tracking-wider text-[#0072bc] leading-none">AJANTA</span>
        <span className="font-sans font-semibold text-[0.42rem] tracking-widest text-[#0072bc] uppercase leading-tight">POLYMERS LIMITED</span>
      </div>
    )
  },
  {
    name: "Microlite",
    website: "https://www.microlite.in",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1.5 text-center">
        <svg viewBox="0 0 80 40" className="h-9 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="40" cy="20" rx="36" ry="16" stroke="#c59b27" strokeWidth="3" fill="none" />
          <polygon points="40,8 54,20 40,32 26,20" fill="#c59b27" />
          <circle cx="40" cy="20" r="3.5" fill="#ffffff" />
        </svg>
        <span className="font-sans font-bold text-[0.85rem] tracking-widest text-[#c59b27]">MICROLITE</span>
      </div>
    )
  },
  {
    name: "Chopra’s",
    website: "Not verified",
    logo: (
      <div className="flex items-center justify-center">
        <div className="rounded-full border-2 border-[#d9232a] px-4 py-1.5 text-center bg-[#d9232a]/5">
          <span className="font-serif italic font-black text-[1.2rem] text-[#d9232a] tracking-wide">Chopra's<sup>®</sup></span>
        </div>
      </div>
    )
  },
  {
    name: "Witmans Industries Pvt. Ltd.",
    website: "https://www.witmansind.com/",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1.5 text-center">
        <svg viewBox="0 0 50 36" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M25 3 C14 14, 8 24, 25 36 C42 24, 36 14, 25 3 Z" fill="#005ba3" />
          <path d="M25 12 C20 18, 17 23, 25 31 C33 23, 30 18, 25 12 Z" fill="#60a5fa" />
        </svg>
        <span className="font-sans font-bold text-[0.52rem] tracking-wider text-[#005ba3] uppercase">WITMANS INDUSTRIES PVT. LTD.</span>
      </div>
    )
  },
  {
    name: "LG Chem",
    website: "https://www.lgchem.com/",
    logo: (
      <div className="flex items-center justify-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#c61654] text-white shrink-0">
          <svg viewBox="0 0 30 30" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="10" cy="10" r="2.2" fill="currentColor" />
            <path d="M10 15 V22 H21" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="font-sans font-bold text-[1.25rem] text-[#374151]">LG Chem</span>
      </div>
    )
  },
  {
    name: "LOTTE Chemical",
    website: "https://www.lottechem.com/en/index.do",
    logo: (
      <div className="flex items-center justify-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e30613] text-white shrink-0">
          <span className="font-serif italic font-bold text-[1.25rem] leading-none">l</span>
        </div>
        <div className="flex flex-col">
          <span className="font-sans font-extrabold tracking-widest text-[1.1rem] text-[#e30613] leading-none">LOTTE</span>
          <span className="font-sans font-bold tracking-wider text-[0.45rem] text-[#374151] uppercase">CHEMICAL</span>
        </div>
      </div>
    )
  },
  {
    name: "Apcotex",
    website: "https://apcotex.com/",
    logo: (
      <div className="flex items-center justify-center gap-2.5">
        <svg viewBox="0 0 44 44" className="h-9 w-9 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="22,4 40,38 4,38" fill="#009bda" />
          <path d="M10 26 Q 22 14, 38 22" stroke="#00a896" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        </svg>
        <span className="font-serif font-black text-[1.35rem] lowercase tracking-tight text-[#d9232a]">apcotex</span>
      </div>
    )
  },
  {
    name: "Himadri Speciality Chemical",
    website: "https://www.himadri.com/",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1 text-center">
        <svg viewBox="0 0 60 38" className="h-9 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 19 L10 6 C 4 16, 14 26, 30 19 Z" fill="#e30613" />
          <path d="M30 19 L50 6 C 56 16, 46 26, 30 19 Z" fill="#f37021" />
          <path d="M30 19 L10 32 C 4 22, 14 12, 30 19 Z" fill="#92278f" />
          <path d="M30 19 L50 32 C 56 22, 46 12, 30 19 Z" fill="#eab308" />
        </svg>
        <span className="font-sans font-bold text-[1rem] text-[#0072bc]">Himadri</span>
      </div>
    )
  },
  {
    name: "PCBL Chemical",
    website: "https://pcblltd.com/",
    logo: (
      <div className="flex items-center justify-center gap-2.5">
        <svg viewBox="0 0 45 40" className="h-9 w-auto shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 36 L6 20 L16 8 L26 8 L36 18 L32 36" stroke="#92278f" strokeWidth="3" strokeLinejoin="round" fill="none" />
          <path d="M6 20 C2 24, 6 28, 10 26" stroke="#92278f" strokeWidth="2.5" fill="none" />
          <circle cx="38" cy="10" r="3.5" stroke="#84cc16" strokeWidth="2" fill="#84cc16" />
        </svg>
        <span className="font-sans font-black text-[1.35rem] tracking-wider text-[#92278f]">PCBL</span>
      </div>
    )
  },
  {
    name: "Sudarshan Chemical Industries",
    website: "https://www.sudarshan.com/",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1 text-center">
        <svg viewBox="0 0 60 30" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 24 C 5 24, 5 8, 20 8 C 35 8, 45 24, 50 12" stroke="url(#sudarshanGradNew)" strokeWidth="5" strokeLinecap="round" fill="none" />
          <circle cx="20" cy="5" r="3.5" fill="#00a896" />
          <circle cx="50" cy="12" r="3.5" fill="#f37021" />
          <defs>
            <linearGradient id="sudarshanGradNew" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00a896" />
              <stop offset="100%" stopColor="#e30613" />
            </linearGradient>
          </defs>
        </svg>
        <span className="font-sans font-extrabold text-[0.85rem] tracking-widest text-[#e30613]">SUDARSHAN</span>
      </div>
    )
  },
  {
    name: "Pidilite Industries",
    website: "https://www.pidilite.com/",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1 text-center">
        <svg viewBox="0 0 80 30" className="h-7 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 24 Q 40 6, 72 24" stroke="#005ba3" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="40" cy="11" r="5.5" fill="#fdb913" />
        </svg>
        <span className="font-sans font-bold text-[1.2rem] text-[#005ba3]">Pidilite</span>
      </div>
    )
  },
  {
    name: "Reliance Industries",
    website: "https://www.ril.com/",
    logo: (
      <div className="flex flex-col items-center justify-center text-center">
        <svg viewBox="0 0 40 28" className="h-7 w-auto mb-0.5" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 3 C 10 3, 5 13, 20 26 C 35 13, 30 3, 20 3 Z" stroke="#b89737" strokeWidth="2.5" fill="none" />
          <circle cx="20" cy="13" r="3.5" fill="#b89737" />
        </svg>
        <span className="font-serif font-bold text-[1rem] leading-none text-[#111827]">Reliance</span>
        <span className="font-sans text-[0.52rem] tracking-wider text-[#4b5563]">Industries Limited</span>
      </div>
    )
  },
  {
    name: "FINERCHEM",
    website: "https://finorchem.com",
    logo: (
      <div className="flex flex-col items-center justify-center gap-0.5 text-center">
        <div className="border-l-4 border-t-4 border-[#e44825] pl-2 pt-0.5">
          <span className="font-sans font-extrabold text-[1rem] tracking-wider text-[#e44825]">FINERCHEM</span>
        </div>
        <span className="font-mono text-[0.42rem] tracking-widest text-[#e44825] uppercase">BREATHING CHEMISTRY</span>
      </div>
    )
  },
  {
    name: "NOCIL Limited",
    website: "https://www.nocil.com/",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1.5 text-center">
        <div className="flex items-center justify-center rounded border-2 border-[#0072bc] px-3 py-0.5 bg-[#0072bc]/10">
          <span className="font-mono font-bold text-[0.75rem] text-[#0072bc]">NOCIL</span>
        </div>
        <span className="font-serif font-bold text-[0.8rem] tracking-wider text-[#111827]">NOCIL LIMITED</span>
      </div>
    )
  },
  {
    name: "Relflex",
    website: "https://relflex.in/",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#b89737] text-white shrink-0">
          <span className="font-serif font-bold text-[1rem]">R</span>
        </div>
        <div className="flex flex-col">
          <span className="font-sans font-bold text-[1.05rem] leading-none text-[#111827]">Relflex</span>
          <span className="font-mono text-[0.48rem] tracking-wider text-[#6b7280]">STYLAMER SBR</span>
        </div>
      </div>
    )
  },
  {
    name: "Madhu Silica",
    website: "https://www.madhusilica.com/",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1 text-center">
        <svg viewBox="0 0 50 34" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <polygon points="25,3 47,31 3,31" stroke="#008fd5" strokeWidth="4" fill="none" />
          <circle cx="25" cy="21" r="5" fill="#008fd5" />
        </svg>
        <span className="font-sans font-bold text-[0.8rem] tracking-wider text-[#111827]">MADHU SILICA</span>
      </div>
    )
  },
  {
    name: "Wacker",
    website: "https://www.wacker.com/",
    logo: (
      <div className="border-2 border-[#18181b] bg-white px-3.5 py-1 text-center rounded-sm">
        <span className="font-serif font-extrabold text-[1.1rem] tracking-widest text-[#18181b]">WACKER</span>
      </div>
    )
  },
  {
    name: "Godrej Industries",
    website: "https://www.godrejindustries.com/",
    logo: (
      <div className="flex items-center justify-center">
        <span className="font-serif italic font-black text-[1.5rem] text-[#a4238e] tracking-tight">Godrej</span>
      </div>
    )
  },
  {
    name: "Nimbasia Stabilizers",
    website: "https://www.nimbasia.com/",
    logo: (
      <div className="flex items-center justify-center gap-2">
        <svg viewBox="0 0 40 32" className="h-8 w-auto shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="18" r="6" fill="#0072bc" />
          <circle cx="28" cy="10" r="4.5" fill="#60a5fa" />
          <circle cx="28" cy="24" r="3.5" fill="#0072bc" />
          <line x1="12" y1="18" x2="28" y2="10" stroke="#0072bc" strokeWidth="2" />
          <line x1="12" y1="18" x2="28" y2="24" stroke="#0072bc" strokeWidth="2" />
        </svg>
        <div className="flex flex-col">
          <span className="font-sans font-bold text-[0.8rem] leading-none text-[#0072bc]">NIMBASIA</span>
          <span className="font-mono text-[0.48rem] tracking-widest text-[#6b7280]">STABILIZERS</span>
        </div>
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
  label = "Authorized Global Supply Network",
  title = "Our Reliable Partners",
  description = "AS Polychem (India) LLP collaborates directly with leading national and international chemical, polymer, and synthetic rubber manufacturers.",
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

        {/* 23 Reliable Companies Brand Logos Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-[var(--gap)]"
        >
          {PARTNERS.map((partner, index) => {
            const cardContent = (
              <div className="flex h-full w-full items-center justify-center transition-transform duration-300 group-hover:scale-105">
                {partner.logo}
              </div>
            );

            return (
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
                {partner.website && partner.website !== "Not verified" ? (
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Visit ${partner.name} Official Website`}
                    className="flex h-full w-full items-center justify-center"
                  >
                    {cardContent}
                  </a>
                ) : (
                  cardContent
                )}
              </motion.div>
            );
          })}
        </div>

        {/* PDF Bottom Banner: Also Deals In */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: slow, ease, delay: 0.3 }}
          className="mt-[var(--gap)] p-4 text-center rounded-[calc(var(--radius-card)*0.75)] bg-slate-900 text-white border border-slate-700 shadow-md"
        >
          <span className="font-extrabold text-[0.85rem] sm:text-[0.95rem] md:text-[1rem] tracking-wide text-sky-400">
            Also Deals In :-{" "}
          </span>
          <span className="font-semibold text-[0.85rem] sm:text-[0.95rem] md:text-[1rem] tracking-wider text-slate-100 uppercase">
            CORK GRANULES/ POWDER, TPU, HIPS, GPPS, RESIN, ABS, NATURAL RUBBER, TITANIUM DIOXIDE, ZINC OXIDES ETC.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
