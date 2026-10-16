// analytics.js
import { APP_CONFIG } from "../lib/config";

const GA_ID = APP_CONFIG.gaMeasurementId;
const isConfigured = Boolean(GA_ID) && !GA_ID.includes("XXXX");

let initialized = false;

// Injects the Google Analytics script only when a real measurement ID is
// configured via VITE_GA_MEASUREMENT_ID. No-ops otherwise.
export const initAnalytics = () => {
  if (initialized || !isConfigured || typeof window === "undefined") return;
  initialized = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { send_page_view: false });
};

export const pageview = (url) => {
  if (!isConfigured || typeof window.gtag !== "function") return;
  window.gtag("config", GA_ID, { page_path: url });
};

export const event = ({ action, category, label, value }) => {
  if (!isConfigured || typeof window.gtag !== "function") return;
  window.gtag("event", action, {
    event_category: category,
    event_label: label,
    value,
  });
};
