import { r as getSql } from "./db-Db4-p_mY.mjs";
import { a as isCategorySlug, i as categoryLabel, t as CATEGORIES } from "./types-C2TSLKq9.mjs";
import { createHash } from "node:crypto";
// node_modules/.nitro/vite/services/ssr/assets/catalog.server-aiysCI0n.js
function formatWhen(iso, now = Date.now()) {
	if (!iso) return "";
	const t = new Date(iso).getTime();
	if (Number.isNaN(t)) return "";
	const delta = now - t;
	if (delta < 6e4) return "Just now";
	const m = Math.floor(delta / 6e4);
	if (m < 60) return `${m}m ago`;
	const h = Math.floor(m / 60);
	if (h < 24) return `${h}h ago`;
	const d = Math.floor(h / 24);
	if (d < 7) return `${d}d ago`;
	return new Date(iso).toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
		timeZone: "UTC"
	});
}
function env(key) {
	return process.env[key]?.trim() || void 0;
}
var GNEWS_URL = "https://gnews.io/api/v4";
var REQUEST_TIMEOUT_MS = 8e3;
var MAX_RETRIES = 1;
var GNewsApiError = class extends Error {
	status;
	retryable;
	constructor(message, status = 500, retryable = false) {
		super(message);
		this.name = "GNewsApiError";
		this.status = status;
		this.retryable = retryable;
	}
};
function cleanText(value, max) {
	const text = value?.replace(/\s+/g, " ").trim() ?? "";
	return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}
function iso$1(value) {
	if (!value) return null;
	const parsed = new Date(value);
	return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
}
function articleId(url) {
	return createHash("sha256").update(url).digest("base64url").slice(0, 16);
}
function canonicalUrl(value) {
	try {
		const url = new URL(value);
		url.hash = "";
		for (const key of [...url.searchParams.keys()]) if (/^(utm_|fbclid|gclid|mc_)/i.test(key)) url.searchParams.delete(key);
		return url.toString().replace(/\/$/, "");
	} catch {
		return value;
	}
}
function errorMessage(status, body) {
	const errors = body.errors;
	const detail = Array.isArray(errors) ? errors[0] : errors ? Object.values(errors)[0] : void 0;
	if (status === 400) return detail || "GNews rejected the request. Check the query and filters.";
	if (status === 401) return "GNews API key is invalid.";
	if (status === 403) return detail || "GNews access is forbidden. Verify the account or quota.";
	if (status === 429) return "GNews rate limit reached. Please try again shortly.";
	if (status === 503 || status >= 500) return "GNews is temporarily unavailable. Please try again shortly.";
	return detail || `GNews request failed (${status}).`;
}
function mapArticle(item, category) {
	const url = item.url?.trim();
	const title = cleanText(item.title, 220);
	if (!url || !title || !/^https?:\/\//i.test(url)) return null;
	return {
		id: articleId(canonicalUrl(url)),
		url,
		title,
		description: cleanText(item.description || item.content, 600),
		imageUrl: item.image?.trim() || null,
		source: cleanText(item.source?.name, 120),
		sourceUrl: item.source?.url?.trim() || null,
		sourceCountry: item.source?.country?.trim() || null,
		author: null,
		publishedAt: iso$1(item.publishedAt),
		category
	};
}
function bounded(value, minimum, maximum, fallback) {
	return Number.isFinite(value) ? Math.min(maximum, Math.max(minimum, Math.trunc(value))) : fallback;
}
async function wait(ms) {
	await new Promise((resolve) => setTimeout(resolve, ms));
}
async function request(path, params) {
	const key = env("GNEWS_API_KEY");
	if (!key) throw new GNewsApiError("GNews API is not configured. Add GNEWS_API_KEY to the server environment.", 503);
	const url = new URL(`${GNEWS_URL}/${path}`);
	Object.entries({
		...params,
		apikey: key
	}).forEach(([name, value]) => url.searchParams.set(name, value));
	for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) try {
		const response = await fetch(url, {
			headers: { Accept: "application/json" },
			signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
		});
		const body = await response.json().catch(() => ({}));
		if (response.ok) return body;
		const retryable = response.status === 429 || response.status === 500 || response.status === 503;
		if (retryable && attempt < MAX_RETRIES) {
			await wait(1e3 * (attempt + 1));
			continue;
		}
		throw new GNewsApiError(errorMessage(response.status, body), response.status, retryable);
	} catch (error) {
		if (error instanceof GNewsApiError) throw error;
		if (attempt < MAX_RETRIES) {
			await wait(1e3 * (attempt + 1));
			continue;
		}
		throw new GNewsApiError("GNews request timed out or could not be reached.", 408, true);
	}
	throw new GNewsApiError("GNews request failed.", 500);
}
async function fetchTopHeadlines({ country, category, page = 1, max = 10 }) {
	return ((await request("top-headlines", {
		category,
		country,
		lang: "en",
		page: String(bounded(page, 1, 100, 1)),
		max: String(bounded(max, 1, 10, 10))
	})).articles ?? []).map((article) => mapArticle(article, category)).filter((article) => Boolean(article));
}
async function searchArticles({ query, country, page = 1, max = 10 }) {
	return ((await request("search", {
		q: query.slice(0, 200),
		country,
		lang: "en",
		sortby: "publishedAt",
		page: String(bounded(page, 1, 100, 1)),
		max: String(bounded(max, 1, 10, 10))
	})).articles ?? []).map((article) => mapArticle(article, "general")).filter((article) => Boolean(article));
}
var CACHE_TTL_MS = 3e5;
var state = globalThis;
var cache = state.__currentxNewsCache ?? (state.__currentxNewsCache = /* @__PURE__ */ new Map());
var jobs = state.__currentxNewsJobs ?? (state.__currentxNewsJobs = /* @__PURE__ */ new Map());
var byDate = (a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
var iso = (value) => {
	if (!value) return null;
	const parsed = value instanceof Date ? value : new Date(value);
	return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
};
function fromRow(row) {
	return {
		id: row.id,
		url: row.url,
		title: row.title,
		description: row.description ?? "",
		imageUrl: row.image_url,
		source: row.source ?? "",
		sourceUrl: null,
		sourceCountry: null,
		author: row.author,
		publishedAt: iso(row.published_at),
		category: isCategorySlug(row.category) ? row.category : "general"
	};
}
async function readDb() {
	return (await (await getSql())`select id, url, title, description, image_url, source, author, published_at, category from articles order by published_at desc nulls last limit 400`).map(fromRow);
}
async function persist(articles) {
	if (!articles.length) return;
	const sql = await getSql();
	for (const article of articles) await sql`insert into articles (id, url, title, description, image_url, source, author, published_at, category, fetched_at) values (${article.id}, ${article.url}, ${article.title}, ${article.description}, ${article.imageUrl}, ${article.source}, ${article.author}, ${article.publishedAt}, ${article.category}, now()) on conflict (id) do update set title = excluded.title, description = excluded.description, image_url = coalesce(excluded.image_url, articles.image_url), source = excluded.source, author = coalesce(excluded.author, articles.author), published_at = coalesce(excluded.published_at, articles.published_at), category = excluded.category, fetched_at = now()`;
}
function dedupe(items) {
	const result = /* @__PURE__ */ new Map();
	for (const item of items) {
		const key = `${item.url}|${item.source.toLowerCase()}|${item.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()}`;
		const previous = result.get(key);
		if (!previous || item.description.length > previous.description.length || !previous.imageUrl && item.imageUrl) result.set(key, item);
	}
	return [...result.values()].sort(byDate);
}
var decorate = (article) => ({
	...article,
	when: formatWhen(article.publishedAt)
});
var warning = (error) => error instanceof GNewsApiError || error instanceof Error ? error.message : "News is unavailable right now.";
function counts(articles, pick) {
	const values = /* @__PURE__ */ new Map();
	for (const article of articles) {
		const name = pick(article);
		if (name) values.set(name, (values.get(name) ?? 0) + 1);
	}
	return [...values.entries()].map(([name, count]) => ({
		name,
		count
	})).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)).slice(0, 6);
}
function topicsFrom(articles) {
	const counts = /* @__PURE__ */ new Map();
	for (const article of articles) for (const word of article.title.split(/[^A-Za-z0-9+.-]+/)) {
		if (word.length < 5 || word === word.toLowerCase()) continue;
		const key = word.toLowerCase();
		const old = counts.get(key);
		counts.set(key, {
			label: old?.label ?? word,
			count: (old?.count ?? 0) + 1
		});
	}
	return [...counts.values()].filter((entry) => entry.count >= 2).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)).slice(0, 8).map((entry) => entry.label);
}
async function loadHeadlines({ country, category, refresh, page = 1, max = 10 }) {
	const key = `${country}:${category}:${page}:${max}`;
	const cached = cache.get(key);
	if (!refresh && cached && Date.now() - cached.at < CACHE_TTL_MS && cached.articles.length) return {
		articles: cached.articles,
		stale: false,
		warning: null
	};
	const existingJob = jobs.get(key);
	const job = existingJob ?? fetchTopHeadlines({
		country,
		category,
		page,
		max
	});
	if (!existingJob) jobs.set(key, job);
	try {
		const articles = dedupe(await job);
		if (!articles.length) throw new GNewsApiError("GNews returned no stories for this filter.", 200);
		cache.set(key, {
			at: Date.now(),
			articles
		});
		persist(articles).catch((error) => console.error("[news] persist failed", error));
		return {
			articles,
			stale: false,
			warning: null
		};
	} catch (error) {
		console.error("[news] GNews request failed", error);
		const saved = await readDb();
		const matching = saved.filter((article) => article.category === category && (!article.sourceCountry || article.sourceCountry.toLowerCase() === country));
		const fallback = matching.length ? matching : saved;
		return {
			articles: fallback,
			stale: fallback.length > 0,
			warning: fallback.length ? `Live ${categoryLabel(category).toLowerCase()} news is unavailable. Showing saved stories instead.` : warning(error)
		};
	} finally {
		if (jobs.get(key) === job) jobs.delete(key);
	}
}
async function buildHome(refresh, country = "in") {
	const categories = [
		"general",
		"world",
		"technology",
		"business",
		"science"
	];
	const requests = categories.flatMap((category) => [loadHeadlines({
		country,
		category,
		refresh,
		max: 10
	}), ...category === "general" ? [loadHeadlines({
		country,
		category,
		refresh,
		page: 2,
		max: 10
	})] : []]);
	const loadedFeeds = await Promise.all(requests);
	const all = dedupe(loadedFeeds.flatMap((feed) => feed.articles));
	const featured = all[0] ?? null;
	const used = new Set(featured ? [featured.id] : []);
	const sections = categories.map((slug) => {
		const available = dedupe(loadedFeeds.filter((_, index) => index === categories.indexOf(slug) || slug === "general" && index === categories.length).flatMap((entry) => entry.articles)).filter((article) => !used.has(article.id));
		const lead = available[0];
		if (!lead) return null;
		used.add(lead.id);
		const stories = available.slice(1, 4);
		stories.forEach((article) => used.add(article.id));
		return {
			slug,
			label: categoryLabel(slug),
			lead: decorate(lead),
			stories: stories.map(decorate)
		};
	}).filter((section) => section !== null);
	const supporting = all.filter((article) => !used.has(article.id)).slice(0, 9);
	supporting.forEach((article) => used.add(article.id));
	const breaking = all.filter((article) => !used.has(article.id)).slice(0, 6);
	breaking.forEach((article) => used.add(article.id));
	const flash = all.filter((article) => !used.has(article.id)).slice(0, 8);
	const warnings = loadedFeeds.map((feed) => feed.warning).filter(Boolean);
	const stale = loadedFeeds.some((feed) => feed.stale);
	return {
		featured: featured ? decorate(featured) : null,
		supporting: supporting.map(decorate),
		breaking: breaking.map(decorate),
		flash: flash.map(decorate),
		sections,
		topics: topicsFrom(all),
		desks: counts(all, (item) => item.source || null),
		authors: counts(all, (item) => item.author),
		warning: warnings[0] ?? null,
		updatedLabel: stale ? "Showing saved stories" : "Updated just now"
	};
}
async function buildCategory(slug, country = "in") {
	const known = CATEGORIES.find((item) => item.slug === slug);
	if (!known) return {
		slug,
		label: "News",
		articles: [],
		warning: "That section does not exist."
	};
	const loaded = await loadHeadlines({
		country,
		category: known.slug,
		refresh: false
	});
	const articles = loaded.articles.map(decorate);
	return {
		slug,
		label: known.label,
		articles,
		warning: loaded.warning ?? (articles.length ? null : `No ${known.label.toLowerCase()} stories right now.`)
	};
}
async function buildSearch(query, country = "in", page = 1) {
	const saved = await readDb();
	const q = query.trim();
	const suggestions = dedupe(saved).slice(0, 6).map(decorate);
	if (!q) return {
		query: "",
		results: [],
		suggestions,
		warning: null
	};
	try {
		const results = dedupe(await searchArticles({
			query: q,
			country,
			page,
			max: 10
		}));
		if (results.length) persist(results).catch((error) => console.error("[news] search persist failed", error));
		return {
			query: q,
			results: results.map(decorate),
			suggestions,
			warning: results.length ? null : "No stories matched that search."
		};
	} catch (error) {
		const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
		return {
			query: q,
			results: saved.filter((article) => terms.every((term) => `${article.title} ${article.description} ${article.source} ${categoryLabel(article.category)}`.toLowerCase().includes(term))).slice(0, 10).map(decorate),
			suggestions,
			warning: warning(error)
		};
	}
}
async function buildArticle(id) {
	if (!/^[A-Za-z0-9_-]{8,32}$/.test(id)) return {
		article: null,
		related: [],
		warning: "That story could not be found."
	};
	const raw = [...cache.values()].flatMap((entry) => entry.articles).find((article) => article.id === id) ?? await readArticle(id);
	if (!raw) return {
		article: null,
		related: [],
		warning: "That story is no longer available."
	};
	const related = (await readDb()).filter((item) => item.id !== raw.id && item.category === raw.category).sort(byDate).slice(0, 3).map(decorate);
	return {
		article: decorate(raw),
		related,
		warning: null
	};
}
async function readArticle(id) {
	const rows = await (await getSql())`select id, url, title, description, image_url, source, author, published_at, category from articles where id = ${id} limit 1`;
	return rows[0] ? fromRow(rows[0]) : null;
}
export { buildArticle, buildCategory, buildHome, buildSearch };
