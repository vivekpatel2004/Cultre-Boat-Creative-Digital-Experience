/**
 * Centralized runtime configuration.
 * Vite exposes only variables prefixed with VITE_ to browser code.
 */
export const env = {
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, ""),
  appName: import.meta.env.VITE_APP_NAME ?? "Cultre Boat",
  isProduction: import.meta.env.PROD,
} as const;
