import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { authClient } from "@/lib/auth/client";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>) => ({ mode: search.mode === "signup" ? "signup" : "signin" }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { mode } = Route.useSearch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const isSignup = mode === "signup";

  async function submit(event: React.FormEvent) {
    event.preventDefault(); setError(null); setPending(true);
    try {
      const result = isSignup
        ? await authClient.signUp.email({ email, password, name: email.split("@")[0] || "Reader" })
        : await authClient.signIn.email({ email, password });
      if (result.error) setError(result.error.message || "Unable to sign in."); else await navigate({ to: "/", search: { country: "in" } });
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to sign in."); }
    finally { setPending(false); }
  }

  return <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-16"><div className="w-full rounded-card border border-line bg-surface p-7 shadow-sm sm:p-10">
    <Link to="/" search={{ country: "in" }} className="cx-display text-lg">CurrentX</Link>
    <h1 className="cx-display mt-10 text-5xl">{isSignup ? "Create account." : "Welcome back."}</h1>
    <p className="mt-3 text-sm text-muted">Save stories and keep your reading history synced.</p>
    <form onSubmit={submit} className="mt-8 grid gap-3">
      <label className="grid gap-2 text-sm">Email<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 rounded-full border border-line bg-bg px-4 outline-none focus:border-accent" /></label>
      <label className="grid gap-2 text-sm">Password<input required minLength={8} type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="h-12 rounded-full border border-line bg-bg px-4 outline-none focus:border-accent" /></label>
      {error ? <p role="alert" className="text-sm text-red-600">{error}</p> : null}
      <button disabled={pending} className="mt-2 h-12 rounded-full bg-fg text-sm text-bg disabled:opacity-50">{pending ? "Please wait…" : isSignup ? "Create account" : "Sign in"}</button>
    </form>
    <p className="mt-8 text-center text-sm text-muted">{isSignup ? "Already have an account?" : "New to CurrentX?"} <a className="text-accent" href={`/login?mode=${isSignup ? "signin" : "signup"}`}>{isSignup ? "Sign in" : "Create one"}</a></p>
  </div></div>;
}
