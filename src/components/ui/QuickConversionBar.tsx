import { useState } from "react";
import { MessageSquare, FileText, Download } from "lucide-react";
import EnquiryModal from "./EnquiryModal";
import { trackWhatsAppClick } from "@/utils/analytics";

export default function QuickConversionBar() {
  const [modalOpen, setModalOpen] = useState(false);
  const [isCatalogue, setIsCatalogue] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");

  const handleOpenQuote = (productName: string = "") => {
    setSelectedProduct(productName);
    setIsCatalogue(false);
    setModalOpen(true);
  };

  const handleOpenCatalogue = () => {
    setSelectedProduct("Product Catalogue (78 Categories)");
    setIsCatalogue(true);
    setModalOpen(true);
  };

  const handleWhatsAppClick = () => {
    trackWhatsAppClick("Quick Conversion Bar");
    const message = encodeURIComponent(
      "Hello AS Polychem team, I would like to inquire about your polymer raw materials, EVA compounds, and rubber chemicals."
    );
    window.open(`https://wa.me/919759322700?text=${message}`, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Floating Conversion Actions Widget */}
      <aside aria-label="Quick Conversion Tools" className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        {/* WhatsApp Us Quick Action */}
        <button
          type="button"
          onClick={handleWhatsAppClick}
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-slate-950 font-mono text-[length:var(--text-label)] font-semibold tracking-[var(--label-tracking)] uppercase shadow-xl hover:bg-[#20ba5a] hover:scale-105 transition-all duration-300 border border-[#25D366]/40 cursor-pointer"
          aria-label="WhatsApp Us"
        >
          <MessageSquare className="w-4 h-4 fill-slate-950 stroke-none" />
          <span className="hidden sm:inline">WhatsApp Us</span>
        </button>

        {/* Request a Quote Button */}
        <button
          type="button"
          onClick={() => handleOpenQuote()}
          className="btn-primary rounded-full shadow-xl min-h-0 py-2.5 px-4 cursor-pointer"
          aria-label="Request a Quote"
        >
          <FileText className="w-4 h-4" />
          <span className="btn-label">Request a Quote</span>
        </button>

        {/* Download Catalogue Action */}
        <button
          type="button"
          onClick={handleOpenCatalogue}
          className="btn-secondary rounded-full shadow-xl min-h-0 py-2.5 px-4 cursor-pointer"
          aria-label="Download Catalogue"
        >
          <Download className="w-4 h-4 text-accent" />
          <span className="btn-label hidden md:inline">Download Catalogue</span>
        </button>
      </aside>

      {/* Global Lead Enquiry Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultProduct={selectedProduct}
        isCatalogueRequest={isCatalogue}
        title={isCatalogue ? "Download AS Polychem Product Catalogue" : "Request a Quote / Enquire About Products"}
        subtitle={
          isCatalogue
            ? "Submit details to instantly view our complete catalogue featuring 78 listed categories & 350+ material grades."
            : "Capture required raw material specifications, volume, and contact details for our Agra & Kanpur sales desk."
        }
      />
    </>
  );
}
