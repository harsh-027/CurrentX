import { f as useTheme } from "./router-lpJn7fru.mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/settings-BuX7zxW3.js
var import_jsx_runtime = require_jsx_runtime();
function SettingsPage() {
	const { theme, setTheme } = useTheme();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl px-4 pt-12 pb-16 md:pt-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "cx-display text-5xl md:text-7xl",
			children: "Settings."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm text-muted",
					children: "Appearance"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid grid-cols-2 gap-3",
					role: "radiogroup",
					"aria-label": "Theme",
					children: ["light", "dark"].map((option) => {
						const selected = theme === option;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "radio",
							"aria-checked": selected,
							onClick: () => setTheme(option),
							className: selected ? "h-20 rounded-card border border-fg bg-surface text-sm font-medium" : "h-20 rounded-card border border-line bg-surface text-sm text-muted",
							children: option === "light" ? "Light" : "Dark"
						}, option);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: "This choice stays on this browser."
				})
			]
		})]
	});
}
export { SettingsPage as component };
