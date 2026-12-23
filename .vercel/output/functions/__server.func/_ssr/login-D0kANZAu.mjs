import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Route$5, p as authClient } from "./router-lpJn7fru.mjs";
// node_modules/.nitro/vite/services/ssr/assets/login-D0kANZAu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const navigate = useNavigate();
	const { mode } = Route$5.useSearch();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	const isSignup = mode === "signup";
	async function submit(event) {
		event.preventDefault();
		setError(null);
		setPending(true);
		try {
			const result = isSignup ? await authClient.signUp.email({
				email,
				password,
				name: email.split("@")[0] || "Reader"
			}) : await authClient.signIn.email({
				email,
				password
			});
			if (result.error) setError(result.error.message || "Unable to sign in.");
			else await navigate({
				to: "/",
				search: { country: "in" }
			});
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Unable to sign in.");
		} finally {
			setPending(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full rounded-card border border-line bg-surface p-7 shadow-sm sm:p-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					search: { country: "in" },
					className: "cx-display text-lg",
					children: "CurrentX"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "cx-display mt-10 text-5xl",
					children: isSignup ? "Create account." : "Welcome back."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: "Save stories and keep your reading history synced."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "mt-8 grid gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "grid gap-2 text-sm",
							children: ["Email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								required: true,
								type: "email",
								value: email,
								onChange: (event) => setEmail(event.target.value),
								className: "h-12 rounded-full border border-line bg-bg px-4 outline-none focus:border-accent"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "grid gap-2 text-sm",
							children: ["Password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								required: true,
								minLength: 8,
								type: "password",
								value: password,
								onChange: (event) => setPassword(event.target.value),
								className: "h-12 rounded-full border border-line bg-bg px-4 outline-none focus:border-accent"
							})]
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "text-sm text-red-600",
							children: error
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							disabled: pending,
							className: "mt-2 h-12 rounded-full bg-fg text-sm text-bg disabled:opacity-50",
							children: pending ? "Please wait…" : isSignup ? "Create account" : "Sign in"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-8 text-center text-sm text-muted",
					children: [
						isSignup ? "Already have an account?" : "New to CurrentX?",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "text-accent",
							href: `/login?mode=${isSignup ? "signin" : "signup"}`,
							children: isSignup ? "Sign in" : "Create one"
						})
					]
				})
			]
		})
	});
}
export { LoginPage as component };
