import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SEO from "@/components/SEO";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { Search, ArrowRight, Home, Package, PhoneCall, Layers, Building2, AlertCircle, Sparkles } from "lucide-react";

const TARGET_KEYWORDS = [
  "EVA compound supplier India",
  "SBR rubber supplier India",
  "TPU supplier India",
  "NBR rubber supplier",
  "EPDM rubber distributor India",
  "Carbon black supplier India",
  "Zinc oxide supplier India",
  "Precipitated silica supplier",
  "PVC resin supplier India",
  "Polymer raw material supplier India",
  "Rubber chemicals distributor India",
  "Pass Microns Anti-Moisture Powder"
];

export default function NotFoundPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  const handleKeywordClick = (keyword: string) => {
    navigate(`/products?q=${encodeURIComponent(keyword)}`);
  };

  return (
    <>
      <SEO
        title="404 Page Not Found | AS Polychem India LLP"
        description="The requested page could not be found. Search AS Polychem 78 catalogue product categories and 350+ footwear chemical and polymer raw material offerings."
        canonical="https://aspolychem.org/404"
      />

      <section className="relative min-h-[80svh] flex flex-col justify-center pt-[clamp(6rem,14svh,8rem)] pb-[clamp(4rem,8vw,6rem)] bg-background text-foreground overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="mx-auto w-[var(--container)] relative z-10">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 font-mono text-xs font-semibold uppercase tracking-wider mb-6">
              <AlertCircle className="w-4 h-4" />
              <span>HTTP 404 • Page Not Found</span>
            </div>

            <TerminalTitleSweep
              text="404"
              className="text-[length:min(var(--text-display),12.5vw)] font-[family-name:var(--font-heading)] font-bold tracking-tight leading-none text-foreground"
            />

            <h2 className="mt-3 text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] font-bold tracking-tight text-balance text-foreground">
              Requested Chemical Link or Page Not Found
            </h2>

            <p className="mt-4 text-[length:var(--text-body-lg)] text-muted-foreground max-w-xl text-pretty leading-relaxed">
              The URL you entered does not exist or may have been relocated. Search our catalogue of <strong className="text-foreground font-semibold">78 listed core product categories</strong> encompassing <strong className="text-foreground font-semibold">350+ specialized material grades</strong>.
            </p>

            {/* Product & Material Search Bar */}
            <form onSubmit={handleSearchSubmit} className="mt-8 w-full max-w-lg relative">
              <div className="relative flex items-center">
                <Search className="absolute left-4 w-5 h-5 text-muted-foreground pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search raw materials (e.g. SBR, EVA, TPU, Carbon Black, Silica)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-28 py-3.5 rounded-full border border-border bg-card/80 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-accent font-sans transition-colors shadow-lg backdrop-blur-sm"
                />
                <button
                  type="submit"
                  className="btn-primary absolute right-1.5 py-2 px-4 min-h-0 text-xs rounded-full cursor-pointer"
                >
                  <span className="btn-label flex items-center gap-1.5">
                    Search
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </form>

            {/* Target Keywords Quick Select */}
            <div className="mt-6 w-full max-w-2xl">
              <p className="font-mono text-xs text-muted-foreground mb-3 uppercase tracking-wider font-semibold flex items-center justify-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                Popular Product & Supplier Keywords
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {TARGET_KEYWORDS.map((kw) => (
                  <button
                    key={kw}
                    onClick={() => handleKeywordClick(kw)}
                    className="px-3 py-1.5 rounded-full text-xs font-mono bg-accent/10 border border-accent/20 text-accent hover:bg-accent hover:text-accent-foreground transition-all cursor-pointer"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Navigation Cards */}
            <div className="mt-12 w-full grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              <a
                href="/"
                className="card p-5 rounded-[var(--radius-card)] bg-card/60 border border-border hover:border-accent/40 transition-colors group flex flex-col justify-between backdrop-blur-sm shadow-xl"
              >
                <div>
                  <Home className="w-5 h-5 text-accent mb-2 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold text-sm text-foreground font-[family-name:var(--font-heading)] group-hover:text-accent transition-colors">Homepage</h3>
                  <p className="text-xs text-muted-foreground mt-1">Return to main overview</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent mt-4" />
              </a>

              <a
                href="/products"
                className="card p-5 rounded-[var(--radius-card)] bg-card/60 border border-border hover:border-accent/40 transition-colors group flex flex-col justify-between backdrop-blur-sm shadow-xl"
              >
                <div>
                  <Package className="w-5 h-5 text-accent mb-2 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold text-sm text-foreground font-[family-name:var(--font-heading)] group-hover:text-accent transition-colors">Product Catalogue</h3>
                  <p className="text-xs text-muted-foreground mt-1">78 core categories & 350+ grades</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent mt-4" />
              </a>

              <a
                href="/raw-materials"
                className="card p-5 rounded-[var(--radius-card)] bg-card/60 border border-border hover:border-accent/40 transition-colors group flex flex-col justify-between backdrop-blur-sm shadow-xl"
              >
                <div>
                  <Layers className="w-5 h-5 text-accent mb-2 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold text-sm text-foreground font-[family-name:var(--font-heading)] group-hover:text-accent transition-colors">Raw Materials</h3>
                  <p className="text-xs text-muted-foreground mt-1">Rubbers, EVA, POE, PU systems</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent mt-4" />
              </a>

              <a
                href="/about-us"
                className="card p-5 rounded-[var(--radius-card)] bg-card/60 border border-border hover:border-accent/40 transition-colors group flex flex-col justify-between backdrop-blur-sm shadow-xl"
              >
                <div>
                  <Building2 className="w-5 h-5 text-accent mb-2 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold text-sm text-foreground font-[family-name:var(--font-heading)] group-hover:text-accent transition-colors">About Us</h3>
                  <p className="text-xs text-muted-foreground mt-1">Agra & Kanpur dual hubs</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent mt-4" />
              </a>
            </div>

            {/* Direct Technical Support Helpdesk */}
            <div className="mt-10 p-6 rounded-[var(--radius-card)] bg-card/60 border border-border backdrop-blur-sm w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-left shadow-xl">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-accent uppercase tracking-wider">
                  <PhoneCall className="w-4 h-4" />
                  <span>Need Sourcing Assistance?</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Contact Agra Office or Kanpur Office for immediate batch quotes & technical support.
                </p>
                <p className="text-xs font-mono text-foreground mt-1 font-semibold">
                  +91-97593-22700 / +91-97593-32700 | info@aspolychem.com
                </p>
              </div>
              <a href="/contact-us" className="btn-primary shrink-0 px-5 py-2.5 min-h-0 text-xs">
                <span className="btn-label">Contact Technical Desk</span>
              </a>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
