export const GROK_PROVIDERS = [
  { providerId: "google", label: "Google" },
  { providerId: "x", label: "X" },
] as const;

export type GrokProviderId = (typeof GROK_PROVIDERS)[number]["providerId"];
