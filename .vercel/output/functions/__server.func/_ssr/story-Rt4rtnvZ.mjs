import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as Bookmark, s as ChevronRight, u as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { u as useBookmarks } from "./router-lpJn7fru.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { i as categoryLabel } from "./types-C2TSLKq9.mjs";
// node_modules/.nitro/vite/services/ssr/assets/story-Rt4rtnvZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Media({ article, className, priority = false }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	if (!article.imageUrl || failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex h-full w-full items-end bg-ink p-5 text-paper", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "cx-display text-2xl",
			children: article.source || "CurrentX"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: article.imageUrl,
		alt: "",
		width: 1600,
		height: 1e3,
		loading: priority ? "eager" : "lazy",
		decoding: "async",
		referrerPolicy: "no-referrer",
		onError: () => setFailed(true),
		className: cn("h-full w-full object-cover", className)
	});
}
function SaveButton({ article, floating = false }) {
	const bookmarks = useBookmarks();
	const className = floating ? "grid size-11 place-items-center rounded-full bg-paper text-ink shadow-none" : "inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm";
	const saved = bookmarks.has(article.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"aria-pressed": saved,
		"aria-label": saved ? "Remove saved story" : "Save story",
		disabled: bookmarks.pendingId === article.id,
		onClick: () => void bookmarks.toggle(article),
		className,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: cn("size-4", saved && "fill-accent text-accent") }), floating ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saved ? "Saved" : "Save" })]
	});
}
function Meta({ article, tone = "light" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: cn("text-xs", tone === "dark" ? "text-band-fg/70" : "text-muted"),
		children: [
			categoryLabel(article.category),
			article.source ? ` · ${article.source}` : "",
			article.when ? ` · ${article.when}` : ""
		]
	});
}
function StoryTile({ article, showSave = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group relative min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/article/$id",
			params: { id: article.id },
			className: "block rounded-tile focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
			children: [article.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "cx-card-shadow cx-media aspect-[16/9] max-h-44 overflow-hidden rounded-tile bg-ink",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Media, {
					article,
					className: "transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
				})
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: article.imageUrl ? "pt-3" : "rounded-card border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "cx-display text-xl leading-tight",
						children: article.title
					}),
					article.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "cx-pretty mt-2 line-clamp-2 text-sm text-muted",
						children: article.description
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, { article })
					})
				]
			})]
		}), showSave ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute right-3 top-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaveButton, {
				article,
				floating: true
			})
		}) : null]
	});
}
function StoryRow({ article, dark = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: article.imageUrl ? "grid min-w-0 grid-cols-[6.5rem_1fr] gap-3 sm:grid-cols-[8rem_1fr]" : "min-w-0 rounded-card border border-line bg-bg p-4",
		children: [article.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/article/$id",
			params: { id: article.id },
			className: "cx-card-shadow cx-media aspect-[4/3] overflow-hidden rounded-card bg-ink",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Media, { article })
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meta, {
					article,
					tone: dark ? "dark" : "light"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "cx-display mt-1 text-lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/article/$id",
						params: { id: article.id },
						className: "hover:opacity-70",
						children: article.title
					})
				}),
				article.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: cn("cx-pretty mt-2 line-clamp-2 text-sm", dark ? "text-band-fg/75" : "text-muted"),
					children: article.description
				}) : null
			]
		})]
	});
}
function FlashItem({ article, index }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/article/$id",
		params: { id: article.id },
		className: "flex gap-3 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "w-6 shrink-0 text-xs tabular-nums text-band-fg/50",
			children: String(index + 1).padStart(2, "0")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "block text-sm leading-5",
			children: article.title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "mt-1 block text-xs text-band-fg/60",
			children: [article.source, article.when ? ` · ${article.when}` : ""]
		})] })]
	}) });
}
function ContinueLink({ article }) {
	if (!article.url) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: article.url,
		target: "_blank",
		rel: "noopener noreferrer",
		className: "inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg",
		children: [
			"Continue at ",
			article.source || "the publisher",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })
		]
	});
}
function ReadLink({ article, label = "Read story" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/article/$id",
		params: { id: article.id },
		className: "inline-flex items-center gap-1 text-sm text-accent",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
	});
}
export { StoryRow as a, SaveButton as i, FlashItem as n, StoryTile as o, ReadLink as r, ContinueLink as t };
