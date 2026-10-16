const env = import.meta.env || {};

export const APP_CONFIG = {
  siteUrl: env.VITE_SITE_URL || "https://yourdomain.com",
  gaMeasurementId: env.VITE_GA_MEASUREMENT_ID || "",
};
