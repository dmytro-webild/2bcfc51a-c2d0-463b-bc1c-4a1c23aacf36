/**
 * Analytics and Conversion Event Tracking Utility
 * Prepared for Google Analytics 4 (GA4), Google Search Console, and Bing Webmaster Tools
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  // Log to GA4 dataLayer if available
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...params,
      timestamp: new Date().toISOString(),
    });
  }

  // Log via gtag if initialized
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

/**
 * Track lead conversion when a product enquiry or quote form is submitted
 */
export function trackLeadSubmission(details: {
  product?: string;
  company?: string;
  source?: string;
}) {
  trackEvent("generate_lead", {
    event_category: "Lead Conversion",
    event_label: details.product || "General Enquiry",
    company_name: details.company || "Not Specified",
    submission_source: details.source || "Website Form",
  });
}

/**
 * Track user clicks on WhatsApp conversion buttons
 */
export function trackWhatsAppClick(source: string = "Floating Button") {
  trackEvent("whatsapp_click", {
    event_category: "Direct Contact",
    event_label: source,
  });
}

/**
 * Track product catalogue downloads
 */
export function trackCatalogueDownload(source: string = "Catalogue CTA") {
  trackEvent("download_catalogue", {
    event_category: "Lead Asset",
    event_label: source,
  });
}
