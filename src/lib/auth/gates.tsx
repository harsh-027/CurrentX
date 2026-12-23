import type { ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { authClient } from "./client";
import { useCurrentUserState } from "./use-current-user";

export const SIGN_IN_PATH = "/login";

export function UserButton() {
  const user = useCurrentUserState().user;
  const navigate = useNavigate();
  if (!user) return <a href="/login" className="rounded-full border border-line px-4 py-2 text-sm">Sign in</a>;
  return <button type="button" className="rounded-full border border-line px-4 py-2 text-sm" onClick={() => { void authClient.signOut().then(() => void navigate({ to: "/", search: { country: "in" } })); }}>{user.displayName} · Sign out</button>;
}

export function SignedIn({ children }: { children: ReactNode }) { return useCurrentUserState().user ? <>{children}</> : null; }
export function SignedOut({ children }: { children: ReactNode }) { return !useCurrentUserState().user ? <>{children}</> : null; }
export function RedirectToSignIn() { return <a href="/login?mode=signin">Sign in to continue</a>; }
