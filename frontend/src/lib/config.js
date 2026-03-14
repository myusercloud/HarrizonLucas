const env = import.meta.env || {};

export const APP_CONFIG = {
  apiBaseUrl: env.VITE_API_BASE_URL || "http://localhost:5000",
  siteUrl: env.VITE_SITE_URL || "https://yourdomain.com",
  gaMeasurementId: env.VITE_GA_MEASUREMENT_ID || "G-XXXXXXXXXX",
};

