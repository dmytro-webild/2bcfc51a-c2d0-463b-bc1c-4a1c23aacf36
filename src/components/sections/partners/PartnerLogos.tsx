import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Partner = {
  name: string;
  category: string;
  website?: string;
  imageSrc?: string;
  logo?: React.ReactNode;
};

// All 23 Authorized Global Partner Brand Logos & Category Subtext Matching Official PDF Sheet
const PARTNERS: Partner[] = [
  {
    name: "KLJ Group",
    category: "TPR, EVA AND PLASTICIZERS",
    website: "https://www.kljgroup.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846058265-ltq4qpfs.png"
  },
  {
    name: "Rymbal",
    category: "POLYURETHANE SYSTEMS",
    website: "https://rymbal.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846058265-ngjs33q7.png"
  },
  {
    name: "Pass Microns",
    category: "CALCIUM CARBONATE & ANTI-MOISTURE POWDER",
    website: "https://www.passmicrons.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846058265-4yy6bq3t.png"
  },
  {
    name: "APAR Industries",
    category: "SPECIALTY OILS",
    website: "https://apar.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846580393-5q7c9aci.png"
  },
  {
    name: "Ajanta Group – Ajanta Polymers Ltd.",
    category: "BLOWING AGENTS",
    website: "https://www.ajantagroup.in/ajanta-polymers-limited.html",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846058264-fj18tfno.png"
  },
  {
    name: "Microlite",
    category: "CALCIUM CARBONATE",
    website: "https://www.microlite.in",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846058263-jvaoejmr.png"
  },
  {
    name: "Chopra’s",
    category: "ZINC STEARATES CALCIUM STEARATES",
    website: "Not verified",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846580393-jsskbd7d.png"
  },
  {
    name: "Witmans Industries Pvt. Ltd.",
    category: "RUBBER PROCESSING OILS",
    website: "https://www.witmansind.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846580392-lzjx7ipr.png"
  },
  {
    name: "LG Chem",
    category: "EVA, POE, SBS",
    website: "https://www.lgchem.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846580392-355s58n0.png"
  },
  {
    name: "LOTTE Chemical",
    category: "EVA",
    website: "https://www.lottechem.com/en/index.do",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846580391-c9d58z5j.png"
  },
  {
    name: "Apcotex",
    category: "SYNTHETIC RUBBER",
    website: "https://apcotex.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796847328741-gqtkvhqz.png"
  },
  {
    name: "Himadri Speciality Chemical",
    category: "CARBON",
    website: "https://www.himadri.com/",
    logo: (
      <div className="flex flex-col items-center justify-center gap-1 text-center">
        <svg viewBox="0 0 60 38" className="h-12 sm:h-14 md:h-16 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 19 L10 6 C 4 16, 14 26, 30 19 Z" fill="#e30613" />
          <path d="M30 19 L50 6 C 56 16, 46 26, 30 19 Z" fill="#f37021" />
          <path d="M30 19 L10 32 C 4 22, 14 12, 30 19 Z" fill="#eab308" />
          <path d="M30 19 L50 32 C 56 22, 46 12, 30 19 Z" fill="#d946ef" />
        </svg>
        <span className="font-sans font-extrabold text-[1.125rem] sm:text-[1.25rem] text-[#0072bc]">Himadri</span>
      </div>
    )
  },
  {
    name: "PCBL Chemical",
    category: "CARBON",
    website: "https://pcblltd.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796847017728-8lfx5rna.png"
  },
  {
    name: "Sudarshan Chemical Industries",
    category: "PIGMENTS",
    website: "https://www.sudarshan.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796847017729-ix6fdih7.png"
  },
  {
    name: "Pidilite Industries",
    category: "PIGMENTS",
    website: "https://www.pidilite.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846814873-yoyz0zoj.png"
  },
  {
    name: "Reliance Industries",
    category: "LDPE, HDPE, LLDPE",
    website: "https://www.ril.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846814874-h5uhvqel.png"
  },
  {
    name: "FINERCHEM",
    category: "ACCELERATORS",
    website: "https://finorchem.com",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846814874-ib4l9ypv.png"
  },
  {
    name: "NOCIL Limited",
    category: "ACCELERATORS",
    website: "https://www.nocil.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796846814874-5awcm52i.png"
  },
  {
    name: "Relflex",
    category: "SBR, PBR, NBR",
    website: "https://relflex.in/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796847017728-ugjqfzj8.png"
  },
  {
    name: "Madhu Silica",
    category: "PRECIPITATED SILICA",
    website: "https://www.madhusilica.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796847017727-u9xcs6aw.png"
  },
  {
    name: "Wacker",
    category: "SILICON EMULSION",
    website: "https://www.wacker.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796847017726-zulyg4i1.png"
  },
  {
    name: "Godrej Industries",
    category: "STEARIC ACID",
    website: "https://www.godrejindustries.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796847328749-zbvkiwag.png"
  },
  {
    name: "Nimbasia Stabilizers",
    category: "STABILIZERS",
    website: "https://www.nimbasia.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796847328745-dth05glj.png"
  },
  {
    name: "Covestro",
    category: "TPU",
    website: "https://www.covestro.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796847871923-wctli7rm.png"
  },
  {
    name: "BASF",
    category: "TPU",
    website: "https://www.basf.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796847871925-bfzzlq30.png"
  },
  {
    name: "COIM",
    category: "TPU",
    website: "https://www.coimgroup.com/",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NFAm83HGCuPlNZAUD8isx1r4ic/uploaded-1796847871925-agj06gc5.png"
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
        "relative py-[var(--section-space)] text-foreground bg-background border-0",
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

        {/* Reliable Companies Brand Logos Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-[var(--gap)]"
        >
          {PARTNERS.map((partner, index) => {
            const cardContent = (
              <div className="flex flex-col h-full w-full items-center justify-between p-3.5 sm:p-4 gap-2 border-0 border-none outline-none ring-0 [border:none]">
                <div className="flex flex-1 items-center justify-center w-full min-h-0 overflow-hidden border-0 border-none outline-none ring-0 [border:none]">
                  {partner.imageSrc ? (
                    <Media
                      src={partner.imageSrc}
                      alt={`${partner.name} logo - ${partner.category}`}
                      className="max-h-[5rem] sm:max-h-[6rem] md:max-h-[6.5rem] max-w-[92%] object-contain p-0.5 border-0 border-none outline-none ring-0 [border:none] [box-shadow:none] transition-transform duration-300 group-hover:scale-[1.05]"
                      loading="lazy"
                    />
                  ) : (
                    partner.logo
                  )}
                </div>
                <div className="w-full text-center pt-1.5 mt-auto shrink-0 space-y-0.5 border-0 border-none outline-none ring-0 [border:none]">
                  <span className="block font-sans text-[0.8125rem] sm:text-[0.875rem] font-bold tracking-tight text-slate-900 group-hover:text-amber-600 transition-colors leading-tight truncate">
                    {partner.name}
                  </span>
                  <span className="block font-mono text-[0.6875rem] sm:text-[0.75rem] font-semibold tracking-wider uppercase text-slate-500 group-hover:text-amber-500 transition-colors leading-tight line-clamp-1">
                    {partner.category}
                  </span>
                </div>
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
                className="group relative flex h-48 sm:h-56 md:h-60 w-full items-center justify-center bg-white rounded-[calc(var(--radius-card)*0.75)] border-0 border-none outline-none ring-0 [border:none] [outline:none] shadow-none hover:shadow-none transition-all duration-300 hover:bg-white hover:scale-[1.03] overflow-hidden"
                style={{ border: "none", outline: "none", boxShadow: "none" }}
              >
                {partner.website && partner.website !== "Not verified" ? (
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Visit ${partner.name} Official Website - ${partner.category}`}
                    className="flex h-full w-full flex-col items-center justify-between border-0 border-none outline-none ring-0 [border:none] [outline:none] focus:ring-0 focus:outline-none"
                    style={{ border: "none", outline: "none", boxShadow: "none" }}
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
          className="mt-[var(--gap)] p-4 text-center rounded-[calc(var(--radius-card)*0.75)] bg-slate-900 text-white border-0 shadow-md"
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
