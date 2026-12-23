import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as listHistory, l as Status, m as clearHistory, o as Route$6, u as useBookmarks } from "./router-lpJn7fru.mjs";
import { a as StoryRow } from "./story-Rt4rtnvZ.mjs";
// node_modules/.nitro/vite/services/ssr/assets/library--nTatQ9E.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LibraryPage() {
	const { tab } = Route$6.useSearch();
	const bookmarks = useBookmarks();
	const [history, setHistory] = (0, import_react.useState)([]);
	const [confirmClear, setConfirmClear] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		listHistory().then(setHistory).catch(() => setHistory([]));
	}, [tab]);
	const rows = tab === "history" ? history : bookmarks.bookmarks;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 pt-12 pb-16 md:pt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "cx-display text-5xl md:text-7xl",
				children: "Library."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "Saved stories and reading history stay on this browser."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 inline-flex rounded-full border border-line bg-surface p-1",
				role: "tablist",
				"aria-label": "Library",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
					to: "saved",
					active: tab === "saved",
					label: "Saved"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tab, {
					to: "history",
					active: tab === "history",
					label: "History"
				})]
			}),
			rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
				title: tab === "history" ? "No reading history." : "No saved stories.",
				body: tab === "history" ? "Stories you open will be listed here." : "Save a story from the news feed and it will stay here on this browser.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					search: { country: "in" },
					className: "text-accent",
					children: "Browse news"
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-6",
				children: rows.map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryRow, { article }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 pl-28 text-xs text-muted sm:pl-40",
					children: [
						tab === "history" ? "Opened" : "Saved",
						" ",
						article.savedLabel || "recently"
					]
				})] }, article.id))
			}),
			tab === "history" && rows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10",
				children: confirmClear ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 rounded-full bg-fg px-5 text-sm text-bg",
						onClick: () => {
							clearHistory().then(() => {
								setHistory([]);
								setConfirmClear(false);
							});
						},
						children: "Confirm clear"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-11 px-3 text-sm text-muted",
						onClick: () => setConfirmClear(false),
						children: "Cancel"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 text-sm text-accent",
					onClick: () => setConfirmClear(true),
					children: "Clear reading history"
				})
			}) : null
		]
	});
}
function Tab({ to, active, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/library",
		search: { tab: to },
		role: "tab",
		"aria-selected": active,
		className: active ? "inline-flex h-9 items-center rounded-full bg-fg px-4 text-sm text-bg" : "inline-flex h-9 items-center rounded-full px-4 text-sm text-muted",
		children: label
	});
}
export { LibraryPage as component };
