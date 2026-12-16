import { useId, useState, useEffect } from "react";
import { X, Send, Download, CheckCircle2, AlertCircle } from "lucide-react";
import { useSiteForm } from "@/components/kit/submitForm";
import { trackLeadSubmission, trackCatalogueDownload } from "@/utils/analytics";

export interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProduct?: string;
  title?: string;
  subtitle?: string;
  isCatalogueRequest?: boolean;
}

const POPULAR_PRODUCTS = [
  "EVA Compound 18% / 28%",
  "SBR Rubber (SBR 1502 / SBR 1712)",
  "Polybutadiene Rubber (PBR 9000)",
  "NBR Rubber (Acrylonitrile Butadiene)",
  "EPDM Rubber Grades",
  "TPU Granules & TPR Compounds",
  "Carbon Black (N330 / N550 / N660)",
  "Zinc Oxide (99.5% Active)",
  "Precipitated Silica & Silane",
  "Pass Microns Anti-Moisture Powder",
  "Polyurethane (PU) Systems",
  "Calcium Carbonate & Mineral Fillers",
  "Product Catalogue (78 Categories)",
  "Other Product / Custom Blending"
];

export default function EnquiryModal({
  isOpen,
  onClose,
  defaultProduct = "",
  title = "Request a Quote & Product Enquiry",
  subtitle = "Fill in your specifications below. Our Agra & Kanpur technical team responds within 2 business hours.",
  isCatalogueRequest = false,
}: EnquiryModalProps) {
  const uid = useId();
  const [productVal, setProductVal] = useState(defaultProduct);

  useEffect(() => {
    if (defaultProduct) {
      setProductVal(defaultProduct);
    } else if (isCatalogueRequest) {
      setProductVal("Product Catalogue (78 Categories)");
    }
  }, [defaultProduct, isCatalogueRequest]);

  const form = useSiteForm((fields) => {
    trackLeadSubmission({
      product: fields.product || productVal,
      company: fields.company,
      source: isCatalogueRequest ? "Catalogue Download Modal" : "Enquiry Modal",
    });

    if (isCatalogueRequest) {
      trackCatalogueDownload("Modal Request");
      window.open("/products", "_blank");
    }
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[var(--radius-card)] bg-card p-6 md:p-8 text-foreground border border-border shadow-2xl">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] mb-2">
            {isCatalogueRequest ? <Download className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
            <span>{isCatalogueRequest ? "Instant Catalogue Download" : "B2B Lead Enquiry"}</span>
          </div>
          <h2 className="text-[length:var(--text-h2)] font-bold text-foreground [font-family:var(--font-heading)] tracking-[-0.04em]">
            {title}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={form.onSubmit} className="space-y-4">
          {form.honeypot}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* 1. Name */}
            <div>
              <label htmlFor={`${uid}-name`} className="block font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                Name <span className="text-accent">*</span>
              </label>
              <input
                id={`${uid}-name`}
                name="name"
                type="text"
                required
                disabled={form.sent}
                placeholder="e.g. Rajesh Kumar"
                className="w-full rounded-[var(--radius-button)] border border-border bg-background px-3 py-2 text-xs text-foreground outline-none focus:border-accent disabled:opacity-50 placeholder:text-muted-foreground/60"
              />
            </div>

            {/* 2. Company Name */}
            <div>
              <label htmlFor={`${uid}-company`} className="block font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                Company Name <span className="text-accent">*</span>
              </label>
              <input
                id={`${uid}-company`}
                name="company"
                type="text"
                required
                disabled={form.sent}
                placeholder="e.g. Apex Rubber Industries"
                className="w-full rounded-[var(--radius-button)] border border-border bg-background px-3 py-2 text-xs text-foreground outline-none focus:border-accent disabled:opacity-50 placeholder:text-muted-foreground/60"
              />
            </div>

            {/* 3. Email */}
            <div>
              <label htmlFor={`${uid}-email`} className="block font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                Email Address <span className="text-accent">*</span>
              </label>
              <input
                id={`${uid}-email`}
                name="email"
                type="email"
                required
                disabled={form.sent}
                placeholder="e.g. "
                className="w-full rounded-[var(--radius-button)] border border-border bg-background px-3 py-2 text-xs text-foreground outline-none focus:border-accent disabled:opacity-50 placeholder:text-muted-foreground/60"
              />
            </div>

            {/* 4. Phone / WhatsApp */}
            <div>
              <label htmlFor={`${uid}-phone`} className="block font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                Phone / WhatsApp <span className="text-accent">*</span>
              </label>
              <input
                id={`${uid}-phone`}
                name="phone"
                type="tel"
                required
                disabled={form.sent}
                placeholder="e.g. "
                className="w-full rounded-[var(--radius-button)] border border-border bg-background px-3 py-2 text-xs text-foreground outline-none focus:border-accent disabled:opacity-50 placeholder:text-muted-foreground/60"
              />
            </div>

            {/* 5. Product Required */}
            <div>
              <label htmlFor={`${uid}-product`} className="block font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                Product Required <span className="text-accent">*</span>
              </label>
              <input
                id={`${uid}-product`}
                name="product"
                type="text"
                required
                value={productVal}
                onChange={(e) => setProductVal(e.target.value)}
                disabled={form.sent}
                placeholder="Select or enter product grade"
                list={`${uid}-products-list`}
                className="w-full rounded-[var(--radius-button)] border border-border bg-background px-3 py-2 text-xs text-foreground outline-none focus:border-accent disabled:opacity-50 placeholder:text-muted-foreground/60"
              />
              <datalist id={`${uid}-products-list`}>
                {POPULAR_PRODUCTS.map((prod) => (
                  <option key={prod} value={prod} />
                ))}
              </datalist>
            </div>

            {/* 6. Quantity Required */}
            <div>
              <label htmlFor={`${uid}-quantity`} className="block font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
                Quantity Required <span className="text-accent">*</span>
              </label>
              <input
                id={`${uid}-quantity`}
                name="quantity"
                type="text"
                required
                disabled={form.sent}
                placeholder="e.g. 5 Metric Tons / 20 Bags"
                className="w-full rounded-[var(--radius-button)] border border-border bg-background px-3 py-2 text-xs text-foreground outline-none focus:border-accent disabled:opacity-50 placeholder:text-muted-foreground/60"
              />
            </div>
          </div>

          {/* 7. Message */}
          <div>
            <label htmlFor={`${uid}-message`} className="block font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground mb-1">
              Technical Specifications / Message
            </label>
            <textarea
              id={`${uid}-message`}
              name="message"
              rows={3}
              disabled={form.sent}
              placeholder="Specify required Shore A hardness, melt flow index, mesh size, target application or delivery location (Agra, Kanpur, Pan India)."
              className="w-full rounded-[var(--radius-button)] border border-border bg-background px-3 py-2 text-xs text-foreground outline-none focus:border-accent disabled:opacity-50 placeholder:text-muted-foreground/60 resize-none"
            />
          </div>

          {/* Submit Button & Status */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={form.sending || form.sent}
              className="btn-primary min-h-[3rem] w-full flex items-center justify-center gap-2"
            >
              <span className="btn-label flex items-center justify-center gap-2">
                {form.sending ? (
                  "Sending Enquiry..."
                ) : form.sent ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Enquiry Submitted Successfully
                  </>
                ) : isCatalogueRequest ? (
                  <>
                    <Download className="w-4 h-4" /> Download 78-Category Catalogue Now
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Submit Product Enquiry to Sales Desk
                  </>
                )}
              </span>
            </button>

            {form.sent && (
              <div className="mt-3 p-3 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs text-center flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thank you! Your enquiry has been received. Our sales team from Agra/Kanpur will reach out shortly.</span>
              </div>
            )}

            {form.failed && (
              <div className="mt-3 p-3 rounded-md bg-destructive/10 border border-destructive/30 text-destructive text-xs text-center flex items-center justify-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{form.error || "Submission error. Click button to retry or call +91-97593-22700 directly."}</span>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
