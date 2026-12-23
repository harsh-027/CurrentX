import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Search } from "../_libs/lucide-react.mjs";
import { d as useNewsSources, i as Route$4, l as Status } from "./router-lpJn7fru.mjs";
import { a as StoryRow } from "./story-Rt4rtnvZ.mjs";
import { r as articleMatchesPublisher } from "./types-C2TSLKq9.mjs";
// node_modules/.nitro/vite/services/ssr/assets/search-BA62ymVd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SearchPage() {
	const data = Route$4.useLoaderData();
	const { country, publisher } = Route$4.useSearch();
	const navigate = useNavigate({ from: "/search" });
	const [value, setValue] = (0, import_react.useState)(data.query);
	const { replaceFeed } = useNewsSources();
	const filteredResults = publisher ? data.results.filter((article) => articleMatchesPublisher(article, publisher)) : data.results;
	(0, import_react.useEffect)(() => {
		replaceFeed("search", [...data.results, ...data.suggestions]);
	}, [
		data.results,
		data.suggestions,
		replaceFeed
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-page px-4 pt-12 pb-16 md:pt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "cx-display text-5xl md:text-7xl",
				children: "Search."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
				className: "mt-8",
				role: "search",
				onSubmit: (event) => {
					event.preventDefault();
					navigate({ search: {
						q: value.trim(),
						country,
						page: 1
					} });
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "relative block max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Search news"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value,
							onChange: (event) => setValue(event.target.value),
							placeholder: "Try a name, place, or topic",
							className: "h-14 w-full rounded-full border border-line bg-surface pr-5 pl-12 text-base text-fg placeholder:text-muted"
						})
					]
				})
			}),
			data.warning ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm text-muted",
				role: "status",
				children: data.warning
			}) : null,
			data.query ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 text-sm text-muted",
				children: filteredResults.length ? `${filteredResults.length} ${filteredResults.length === 1 ? "story" : "stories"} for “${data.query}”` : `No stories for “${data.query}”`
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 text-sm text-muted",
				children: "Search the stories CurrentX has gathered, or browse what is new."
			}),
			data.query && !filteredResults.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
				title: publisher ? "No stories from this publisher." : "No matches.",
				body: publisher ? "Clear the publisher filter to browse all search results." : "Try a shorter phrase, or open a section from the menu.",
				action: publisher ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `/search?q=${encodeURIComponent(data.query)}&country=${country}`,
					className: "inline-flex h-11 items-center rounded-full bg-fg px-5 text-sm text-bg",
					children: "Clear publisher filter"
				}) : void 0
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid max-w-3xl gap-6",
				children: (data.query ? filteredResults : data.suggestions).map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryRow, { article }, article.id))
			})
		]
	});
}
export { SearchPage as component };
