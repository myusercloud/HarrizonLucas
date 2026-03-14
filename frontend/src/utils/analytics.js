// analytics.js
import { APP_CONFIG } from "../lib/config";

export const pageview = (url) => {
  if (!window.gtag) return;
  window.gtag("config", APP_CONFIG.gaMeasurementId, {
    page_path: url,
  });
};

export const event = ({ action, category, label, value }) => {
  if (!window.gtag) return;
  window.gtag("event", action, {
    event_category: category,
    event_label: label,
    value,
  });
};
