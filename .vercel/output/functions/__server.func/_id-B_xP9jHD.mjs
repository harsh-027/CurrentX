import { o as __toESM } from "./_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { c as ChevronLeft } from "./_libs/lucide-react.mjs";
import { g as recordRead, l as Status, r as Route$2 } from "./_ssr/router-lpJn7fru.mjs";
import { i as SaveButton, o as StoryTile, t as ContinueLink } from "./_ssr/story-Rt4rtnvZ.mjs";
import { i as categoryLabel } from "./_ssr/types-C2TSLKq9.mjs";
// node_modules/.nitro/vite/services/ssr/assets/_id-B_xP9jHD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ArticlePage() {
	const data = Route$2.useLoaderData();
	const article = data.article;
	(0, import_react.useEffect)(() => {
		if (!article) return;
		recordRead({ data: {
			...article,
			savedLabel: "recently"
		} }).catch(() => void 0);
	}, [article?.id]);
	if (!article) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
		title: "Story unavailable.",
		body: data.warning ?? "This story is no longer in the feed.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			search: { country: "in" },
			className: "text-accent",
			children: "Back to news"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto max-w-3xl px-4 pt-10 pb-8 md:pt-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/category/$slug",
				params: { slug: article.category },
				search: { country: "in" },
				className: "inline-flex items-center gap-1 text-sm text-accent",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }), categoryLabel(article.category)]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "cx-display mt-5 text-4xl sm:text-5xl md:text-6xl",
				children: article.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-5 text-sm text-muted",
				children: [
					article.source || "Publisher",
					article.author ? ` · ${article.author}` : "",
					article.when ? ` · ${article.when}` : ""
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaveButton, { article })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Figure, { article }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "cx-pretty mt-8 text-xl leading-relaxed",
				children: article.description || "The publisher did not include a summary for this story."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "This is the publisher’s summary, not the full article. CurrentX does not rewrite or extend it."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 flex flex-wrap items-center gap-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContinueLink, { article })
			}),
			data.related.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-16 border-t border-line pt-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "cx-display text-3xl",
					children: "Related."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-8 sm:grid-cols-3",
					children: data.related.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryTile, { article: item }, item.id))
				})]
			}) : null
		]
	});
}
function Figure({ article }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	if (!article.imageUrl || failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "cx-card-shadow cx-hero-media mt-8 max-h-[18rem] flex items-end rounded-tile bg-ink p-6 text-paper sm:max-h-[26rem]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "cx-display text-3xl",
			children: article.source || "CurrentX"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: article.imageUrl,
		alt: "",
		width: 1600,
		height: 1e3,
		referrerPolicy: "no-referrer",
		onError: () => setFailed(true),
		className: "cx-card-shadow cx-hero-media mt-8 max-h-[18rem] w-full rounded-tile object-cover sm:max-h-[26rem]"
	});
}
export { ArticlePage as component };
