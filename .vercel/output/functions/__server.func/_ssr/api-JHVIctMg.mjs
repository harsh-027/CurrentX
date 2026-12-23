import { t as createServerRpc } from "./createServerRpc-CcwiDFzT.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { o as isCountryCode } from "./types-C2TSLKq9.mjs";
// node_modules/.nitro/vite/services/ssr/assets/api-JHVIctMg.js
function emptyHome(warning) {
	return {
		featured: null,
		supporting: [],
		breaking: [],
		flash: [],
		sections: [],
		topics: [],
		desks: [],
		authors: [],
		warning,
		updatedLabel: "Unavailable"
	};
}
var getHome_createServerFn_handler = createServerRpc({
	id: "ea25c77dd0d1350da2cbc3b5a87999164333b6646378efad8c48e039b5ea7bc5",
	name: "getHome",
	filename: "src/lib/news/api.ts"
}, (opts) => getHome.__executeServer(opts));
var getHome = createServerFn({ method: "GET" }).validator((input) => ({
	refresh: Boolean(input?.refresh),
	country: input?.country && isCountryCode(input.country) ? input.country : "in"
})).handler(getHome_createServerFn_handler, async ({ data }) => {
	try {
		const { buildHome } = await import("./catalog.server-aiysCI0n.mjs");
		return await buildHome(data.refresh, data.country);
	} catch (error) {
		console.error("[news] home failed", error);
		return emptyHome("News could not be loaded. Try refresh.");
	}
});
var getCategory_createServerFn_handler = createServerRpc({
	id: "02dba4e1d4da82ad46f46fb2bdc417c2b53c44da287c3c5dceca9649228be540",
	name: "getCategory",
	filename: "src/lib/news/api.ts"
}, (opts) => getCategory.__executeServer(opts));
var getCategory = createServerFn({ method: "GET" }).validator((input) => ({
	slug: (input?.slug ?? "").slice(0, 40),
	country: input?.country && isCountryCode(input.country) ? input.country : "in"
})).handler(getCategory_createServerFn_handler, async ({ data }) => {
	try {
		const { buildCategory } = await import("./catalog.server-aiysCI0n.mjs");
		return await buildCategory(data.slug, data.country);
	} catch (error) {
		console.error("[news] category failed", error);
		return {
			slug: data.slug,
			label: "News",
			articles: [],
			warning: "That section could not be loaded."
		};
	}
});
var searchNews_createServerFn_handler = createServerRpc({
	id: "3055c68053403ff32fb678ea15a2e004208b64d5aa1ba85d3c36d6a045e6a3b0",
	name: "searchNews",
	filename: "src/lib/news/api.ts"
}, (opts) => searchNews.__executeServer(opts));
var searchNews = createServerFn({ method: "GET" }).validator((input) => ({
	q: (input?.q ?? "").replace(/\s+/g, " ").trim().slice(0, 200),
	country: input?.country && isCountryCode(input.country) ? input.country : "in",
	page: Number.isFinite(input?.page) ? Math.min(100, Math.max(1, Math.trunc(input?.page))) : 1
})).handler(searchNews_createServerFn_handler, async ({ data }) => {
	try {
		const { buildSearch } = await import("./catalog.server-aiysCI0n.mjs");
		return await buildSearch(data.q, data.country, data.page);
	} catch (error) {
		console.error("[news] search failed", error);
		return {
			query: data.q,
			results: [],
			suggestions: [],
			warning: "Search could not be completed."
		};
	}
});
var getArticle_createServerFn_handler = createServerRpc({
	id: "671960726b70c082d3cc692720b29ee4a066a6f8a423c42c19928540f4d79724",
	name: "getArticle",
	filename: "src/lib/news/api.ts"
}, (opts) => getArticle.__executeServer(opts));
var getArticle = createServerFn({ method: "GET" }).validator((input) => ({ id: (input?.id ?? "").slice(0, 40) })).handler(getArticle_createServerFn_handler, async ({ data }) => {
	try {
		const { buildArticle } = await import("./catalog.server-aiysCI0n.mjs");
		return await buildArticle(data.id);
	} catch (error) {
		console.error("[news] article failed", error);
		return {
			article: null,
			related: [],
			warning: "This story could not be opened."
		};
	}
});
export { getArticle_createServerFn_handler, getCategory_createServerFn_handler, getHome_createServerFn_handler, searchNews_createServerFn_handler };
