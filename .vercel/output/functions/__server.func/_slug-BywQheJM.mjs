import { o as __toESM } from "./_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, y as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { d as useNewsSources, l as Status, n as Route$1 } from "./_ssr/router-lpJn7fru.mjs";
import { o as StoryTile } from "./_ssr/story-Rt4rtnvZ.mjs";
import { r as articleMatchesPublisher } from "./_ssr/types-C2TSLKq9.mjs";
// node_modules/.nitro/vite/services/ssr/assets/_slug-BywQheJM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CategoryPage() {
	const data = Route$1.useLoaderData();
	const { country, publisher } = Route$1.useSearch();
	const { replaceFeed } = useNewsSources();
	const [count, setCount] = (0, import_react.useState)(9);
	const filteredArticles = publisher ? data.articles.filter((article) => articleMatchesPublisher(article, publisher)) : data.articles;
	const articles = filteredArticles.slice(0, count);
	(0, import_react.useEffect)(() => {
		replaceFeed(data.slug, data.articles);
	}, [
		data.articles,
		data.slug,
		replaceFeed
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-page px-4 pt-12 pb-8 md:pt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					search: { country: "in" },
					className: "hover:underline",
					children: "News"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "cx-display mt-3 text-5xl md:text-7xl",
				children: [data.label, "."]
			}),
			data.warning && !data.articles.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
				title: "Nothing in this section.",
				body: data.warning
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [data.warning ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm text-muted",
				role: "status",
				children: data.warning
			}) : null, publisher && !filteredArticles.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
				title: "No stories from this publisher.",
				body: "Clear the publisher filter to browse this section again.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/category/$slug",
					params: { slug: data.slug },
					search: {
						country,
						publisher: void 0
					},
					className: "inline-flex h-11 items-center rounded-full bg-fg px-5 text-sm text-bg",
					children: "Clear publisher filter"
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3",
				children: articles.map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryTile, { article }, article.id))
			}), count < filteredArticles.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "py-12 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 rounded-full border border-line px-5 text-sm",
					onClick: () => setCount((value) => value + 9),
					children: "Show more"
				})
			}) : null] })] })
		]
	});
}
export { CategoryPage as component };
