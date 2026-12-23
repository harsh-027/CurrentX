import { useMemo } from "react";
import { authClient, authEnabled } from "./client";

export type AppUser = { id: string; displayName: string; primaryEmail: string; profileImageUrl: string | null; isDevFallback?: boolean };

const DEV_USER: AppUser = { id: "dev-user", displayName: "Reader", primaryEmail: "reader@currentx.local", profileImageUrl: null, isDevFallback: true };

export function useCurrentUserState() {
  const session = authClient.useSession();
  return useMemo(() => {
    if (!authEnabled) return { user: DEV_USER, isPending: false };
    const user = session.data?.user;
    return {
      user: user ? { id: user.id, displayName: user.name || user.email, primaryEmail: user.email, profileImageUrl: user.image ?? null } : null,
      isPending: session.isPending,
    };
  }, [session.data, session.isPending]);
}

export function useCurrentUser() {
  return useCurrentUserState().user;
}
