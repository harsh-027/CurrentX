import { createAuthClient } from "better-auth/react";
import { GROK_PROVIDERS, type GrokProviderId } from "./providers";

export const authEnabled = import.meta.env.VITE_AUTH_ENABLED !== "false";
export const authClient = createAuthClient({ baseURL: typeof window === "undefined" ? undefined : window.location.origin });

export async function signIn(provider: GrokProviderId) {
  return authClient.signIn.social({ provider, callbackURL: "/" });
}

export { GROK_PROVIDERS };
