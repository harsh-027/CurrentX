import { o as __toESM } from "../_runtime.mjs";
import { Jt as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as ChevronRight } from "../_libs/lucide-react.mjs";
import { c as getHome, d as useNewsSources, l as Status, s as Route$7 } from "./router-lpJn7fru.mjs";
import { n as FlashItem, o as StoryTile, r as ReadLink } from "./story-Rt4rtnvZ.mjs";
import { r as articleMatchesPublisher } from "./types-C2TSLKq9.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BqiXs-cN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HomePage() {
	const initial = Route$7.useLoaderData();
	const { country, publisher } = Route$7.useSearch();
	const { replaceFeed } = useNewsSources();
	const [data, setData] = (0, import_react.useState)(initial);
	const [refreshing, setRefreshing] = (0, import_react.useState)(false);
	const [visibleCount, setVisible] = (0, import_react.useState)(5);
	(0, import_react.useEffect)(() => setData(initial), [initial]);
	(0, import_react.useEffect)(() => replaceFeed("home", allHomeArticles(data)), [data, replaceFeed]);
	async function refresh() {
		setRefreshing(true);
		try {
			setData(await getHome({ data: {
				refresh: true,
				country
			} }));
		} finally {
			setRefreshing(false);
		}
	}
	const filteredData = filterHomeData(data, publisher);
	if (!filteredData.featured) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {
		title: publisher ? "No stories from this publisher." : "No stories yet.",
		body: publisher ? "Clear the publisher filter to browse all available stories." : data.warning ?? "CurrentX could not reach the news feeds.",
		action: publisher ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/",
			search: {
				country,
				publisher: void 0
			},
			className: "inline-flex h-11 items-center rounded-full bg-fg px-5 text-sm text-bg",
			children: "Clear publisher filter"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "h-11 rounded-full bg-fg px-5 text-sm text-bg",
			onClick: () => void refresh(),
			children: refreshing ? "Refreshing" : "Try again"
		})
	});
	const featured = filteredData.featured;
	const sections = filteredData.sections.slice(0, visibleCount);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-page px-4 pt-9 pb-7 md:pt-12",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Top story"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted",
						children: [data.updatedLabel, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "ml-3 text-accent",
							onClick: () => void refresh(),
							disabled: refreshing,
							children: refreshing ? "Refreshing" : "Refresh"
						})]
					})]
				}),
				data.warning ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 rounded-card border border-line bg-surface px-4 py-3 text-sm text-muted",
					role: "status",
					children: data.warning
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid items-center gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(17rem,.72fr)] lg:gap-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "cx-display max-w-4xl text-3xl sm:text-5xl lg:text-6xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/article/$id",
								params: { id: featured.id },
								className: "hover:text-muted",
								children: featured.title
							})
						}),
						featured.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "cx-pretty mt-3 max-w-2xl text-base text-muted md:text-lg",
							children: featured.description
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap items-center gap-x-5 gap-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReadLink, { article: featured }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									featured.source,
									featured.author ? ` · ${featured.author}` : "",
									featured.when ? ` · ${featured.when}` : ""
								]
							})]
						})
					] }), featured.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/article/$id",
						params: { id: featured.id },
						className: "cx-card-shadow block aspect-[16/10] max-h-[17rem] overflow-hidden rounded-tile bg-ink lg:aspect-[4/3]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroImage, { article: featured })
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-tile border border-line bg-surface p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Top story"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "cx-display mt-2 text-2xl",
							children: featured.source || "CurrentX"
						})]
					})]
				})
			]
		}),
		filteredData.supporting.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-page px-4 pb-9",
			"aria-label": "Latest news",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-end justify-between gap-4 border-b border-line pb-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "cx-display text-3xl md:text-4xl",
					children: "Latest news."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/search",
					search: {
						q: "",
						country,
						page: 1
					},
					className: "text-sm text-accent",
					children: "See all"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid items-start gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4",
				children: filteredData.supporting.map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryTile, {
					article,
					showSave: false
				}, article.id))
			})]
		}) : null,
		filteredData.topics.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-page px-4 pb-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm text-muted",
				children: "Trending"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-wrap gap-2",
				children: filteredData.topics.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/search",
					search: {
						q: topic,
						country,
						page: 1
					},
					className: "inline-flex h-9 items-center rounded-full border border-line bg-surface px-4 text-sm hover:border-fg",
					children: topic
				}) }, topic))
			})]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-band text-band-fg",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-page gap-8 px-4 py-10 lg:grid-cols-12 lg:py-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "cx-display text-4xl md:text-5xl",
						children: "Breaking."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3",
						children: filteredData.breaking.map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "min-w-0 rounded-card border border-band-fg/10 bg-band-fg/[.04] p-4",
							children: [
								article.imageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/article/$id",
									params: { id: article.id },
									className: "cx-card-shadow mb-3 block aspect-[16/9] overflow-hidden rounded-card bg-ink",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BreakImage, { article })
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "cx-display line-clamp-3 text-xl",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/article/$id",
										params: { id: article.id },
										children: article.title
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-xs text-band-fg/70",
									children: [article.source, article.when ? ` · ${article.when}` : ""]
								})
							]
						}, article.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "lg:col-span-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm text-band-fg/70",
							children: "Now"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "mt-1 divide-y divide-band-fg/15",
							children: filteredData.flash.map((article, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlashItem, {
								article,
								index
							}, article.id))
						}),
						filteredData.desks.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm text-band-fg/70",
								children: "Desks"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 space-y-2 text-sm",
								children: filteredData.desks.map((desk) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: desk.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "tabular-nums text-band-fg/60",
										children: desk.count
									})]
								}, desk.name))
							})]
						}) : null
					]
				})]
			})
		}),
		sections.map((section, index) => {
			const articles = [section.lead, ...section.stories];
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: index % 2 === 0 ? "bg-surface" : "bg-bg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-page px-4 py-10 md:py-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "cx-display text-4xl md:text-5xl",
							children: [section.label, "."]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/category/$slug",
							params: { slug: section.slug },
							search: { country },
							className: "inline-flex items-center gap-1 pb-1 text-sm text-accent",
							children: ["See all", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 grid items-start gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4",
						children: articles.map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryTile, {
							article,
							showSave: false
						}, article.id))
					})]
				})
			}, section.slug);
		}),
		visibleCount < filteredData.sections.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-page px-4 py-8 text-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "h-11 rounded-full border border-line px-5 text-sm",
				onClick: () => setVisible((count) => count + 5),
				children: "Show more sections"
			})
		}) : null
	] });
}
function allHomeArticles(data) {
	return [
		data.featured,
		...data.supporting,
		...data.breaking,
		...data.flash,
		...data.sections.flatMap((section) => [section.lead, ...section.stories])
	].filter((article) => Boolean(article));
}
function filterHomeData(data, publisher) {
	if (!publisher) return data;
	const filter = (article) => articleMatchesPublisher(article, publisher);
	return {
		...data,
		featured: data.featured && filter(data.featured) ? data.featured : null,
		supporting: data.supporting.filter(filter),
		breaking: data.breaking.filter(filter),
		flash: data.flash.filter(filter),
		sections: data.sections.map((section) => ({
			...section,
			lead: filter(section.lead) ? section.lead : null,
			stories: section.stories.filter(filter)
		})).filter((section) => Boolean(section.lead))
	};
}
function HeroImage({ article }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
		article,
		priority: true
	});
}
function BreakImage({ article }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, { article });
}
function Frame({ article, priority = false }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	if (!article.imageUrl || failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-full min-h-0 items-end bg-ink p-5 text-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "cx-display text-2xl",
			children: article.source || "CurrentX"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: article.imageUrl,
		alt: "",
		width: 960,
		height: 600,
		loading: priority ? "eager" : "lazy",
		decoding: "async",
		referrerPolicy: "no-referrer",
		onError: () => setFailed(true),
		className: "h-full w-full object-cover"
	});
}
export { HomePage as component };
