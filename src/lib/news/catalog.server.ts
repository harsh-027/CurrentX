import { getSql } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { CATEGORIES, categoryLabel, DEFAULT_COUNTRY, isCategorySlug, type Article, type ArticleData, type CategoryData, type CategorySlug, type CountryCode, type HomeData, type SearchData } from "./types";
import { fetchTopHeadlines, GNewsApiError, searchArticles, type NewsArticle } from "./gnews.server";

const CACHE_TTL_MS = 5 * 60 * 1000;
type CacheEntry = { at: number; articles: NewsArticle[] };
type ArticleRow = { id: string; url: string; title: string; description: string | null; image_url: string | null; source: string | null; author: string | null; published_at: Date | string | null; category: string };
const state = globalThis as typeof globalThis & { __currentxNewsCache?: Map<string, CacheEntry>; __currentxNewsJobs?: Map<string, Promise<NewsArticle[]>> };
const cache = state.__currentxNewsCache ?? (state.__currentxNewsCache = new Map());
const jobs = state.__currentxNewsJobs ?? (state.__currentxNewsJobs = new Map());

const byDate = (a: NewsArticle, b: NewsArticle) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
const iso = (value: Date | string | null | undefined): string | null => { if (!value) return null; const parsed = value instanceof Date ? value : new Date(value); return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString(); };
function fromRow(row: ArticleRow): NewsArticle { return { id: row.id, url: row.url, title: row.title, description: row.description ?? "", imageUrl: row.image_url, source: row.source ?? "", sourceUrl: null, sourceCountry: null, author: row.author, publishedAt: iso(row.published_at), category: isCategorySlug(row.category) ? row.category : "general" }; }
async function readDb(): Promise<NewsArticle[]> { const sql = await getSql(); const rows = await sql<ArticleRow>`select id, url, title, description, image_url, source, author, published_at, category from articles order by published_at desc nulls last limit 400`; return rows.map(fromRow); }
async function persist(articles: NewsArticle[]): Promise<void> { if (!articles.length) return; const sql = await getSql(); for (const article of articles) await sql`insert into articles (id, url, title, description, image_url, source, author, published_at, category, fetched_at) values (${article.id}, ${article.url}, ${article.title}, ${article.description}, ${article.imageUrl}, ${article.source}, ${article.author}, ${article.publishedAt}, ${article.category}, now()) on conflict (id) do update set title = excluded.title, description = excluded.description, image_url = coalesce(excluded.image_url, articles.image_url), source = excluded.source, author = coalesce(excluded.author, articles.author), published_at = coalesce(excluded.published_at, articles.published_at), category = excluded.category, fetched_at = now()`; }
function dedupe(items: NewsArticle[]): NewsArticle[] { const result = new Map<string, NewsArticle>(); for (const item of items) { const key = `${item.url}|${item.source.toLowerCase()}|${item.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()}`; const previous = result.get(key); if (!previous || item.description.length > previous.description.length || (!previous.imageUrl && item.imageUrl)) result.set(key, item); } return [...result.values()].sort(byDate); }
const decorate = (article: NewsArticle): Article => ({ ...article, when: formatWhen(article.publishedAt) });
const warning = (error: unknown) => error instanceof GNewsApiError || error instanceof Error ? error.message : "News is unavailable right now.";
function counts(articles: NewsArticle[], pick: (article: NewsArticle) => string | null) { const values = new Map<string, number>(); for (const article of articles) { const name = pick(article); if (name) values.set(name, (values.get(name) ?? 0) + 1); } return [...values.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)).slice(0, 6); }
function topicsFrom(articles: NewsArticle[]): string[] { const counts = new Map<string, { label: string; count: number }>(); for (const article of articles) for (const word of article.title.split(/[^A-Za-z0-9+.-]+/)) { if (word.length < 5 || word === word.toLowerCase()) continue; const key = word.toLowerCase(); const old = counts.get(key); counts.set(key, { label: old?.label ?? word, count: (old?.count ?? 0) + 1 }); } return [...counts.values()].filter((entry) => entry.count >= 2).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)).slice(0, 8).map((entry) => entry.label); }

async function loadHeadlines({ country, category, refresh, page = 1, max = 10 }: { country: CountryCode; category: CategorySlug; refresh: boolean; page?: number; max?: number }) {
  const key = `${country}:${category}:${page}:${max}`; const cached = cache.get(key);
  if (!refresh && cached && Date.now() - cached.at < CACHE_TTL_MS && cached.articles.length) return { articles: cached.articles, stale: false, warning: null as string | null };
  const existingJob = jobs.get(key); const job = existingJob ?? fetchTopHeadlines({ country, category, page, max }); if (!existingJob) jobs.set(key, job);
  try { const articles = dedupe(await job); if (!articles.length) throw new GNewsApiError("GNews returned no stories for this filter.", 200); cache.set(key, { at: Date.now(), articles }); void persist(articles).catch((error) => console.error("[news] persist failed", error)); return { articles, stale: false, warning: null }; }
  catch (error) { console.error("[news] GNews request failed", error); const saved = await readDb(); const matching = saved.filter((article) => article.category === category && (!article.sourceCountry || article.sourceCountry.toLowerCase() === country)); const fallback = matching.length ? matching : saved; return { articles: fallback, stale: fallback.length > 0, warning: fallback.length ? `Live ${categoryLabel(category).toLowerCase()} news is unavailable. Showing saved stories instead.` : warning(error) }; }
  finally { if (jobs.get(key) === job) jobs.delete(key); }
}

export async function buildHome(refresh: boolean, country: CountryCode = DEFAULT_COUNTRY): Promise<HomeData> {
  const categories: CategorySlug[] = ["general", "world", "technology", "business", "science"];
  const requests = categories.flatMap((category) => [
    loadHeadlines({ country, category, refresh, max: 10 }),
    ...(category === "general" ? [loadHeadlines({ country, category, refresh, page: 2, max: 10 })] : []),
  ]);
  const loadedFeeds = await Promise.all(requests);
  const all = dedupe(loadedFeeds.flatMap((feed) => feed.articles));
  const featured = all[0] ?? null;
  const used = new Set(featured ? [featured.id] : []);
  const sections = categories.map((slug) => {
    const feed = dedupe(loadedFeeds.filter((_, index) => index === categories.indexOf(slug) || (slug === "general" && index === categories.length)).flatMap((entry) => entry.articles));
    const available = feed.filter((article) => !used.has(article.id));
    const lead = available[0];
    if (!lead) return null;
    used.add(lead.id);
    const stories = available.slice(1, 4);
    stories.forEach((article) => used.add(article.id));
    return { slug, label: categoryLabel(slug), lead: decorate(lead), stories: stories.map(decorate) };
  }).filter((section) => section !== null) as HomeData["sections"];
  const supporting = all.filter((article) => !used.has(article.id)).slice(0, 9);
  supporting.forEach((article) => used.add(article.id));
  const breaking = all.filter((article) => !used.has(article.id)).slice(0, 6);
  breaking.forEach((article) => used.add(article.id));
  const flash = all.filter((article) => !used.has(article.id)).slice(0, 8);
  const warnings = loadedFeeds.map((feed) => feed.warning).filter(Boolean);
  const stale = loadedFeeds.some((feed) => feed.stale);
  return { featured: featured ? decorate(featured) : null, supporting: supporting.map(decorate), breaking: breaking.map(decorate), flash: flash.map(decorate), sections, topics: topicsFrom(all), desks: counts(all, (item) => item.source || null), authors: counts(all, (item) => item.author), warning: warnings[0] ?? null, updatedLabel: stale ? "Showing saved stories" : "Updated just now" };
}
export async function buildCategory(slug: string, country: CountryCode = DEFAULT_COUNTRY): Promise<CategoryData> { const known = CATEGORIES.find((item) => item.slug === slug); if (!known) return { slug, label: "News", articles: [], warning: "That section does not exist." }; const loaded = await loadHeadlines({ country, category: known.slug, refresh: false }); const articles = loaded.articles.map(decorate); return { slug, label: known.label, articles, warning: loaded.warning ?? (articles.length ? null : `No ${known.label.toLowerCase()} stories right now.`) }; }
export async function buildSearch(query: string, country: CountryCode = DEFAULT_COUNTRY, page = 1): Promise<SearchData> { const saved = await readDb(); const q = query.trim(); const suggestions = dedupe(saved).slice(0, 6).map(decorate); if (!q) return { query: "", results: [], suggestions, warning: null }; try { const results = dedupe(await searchArticles({ query: q, country, page, max: 10 })); if (results.length) void persist(results).catch((error) => console.error("[news] search persist failed", error)); return { query: q, results: results.map(decorate), suggestions, warning: results.length ? null : "No stories matched that search." }; } catch (error) { const terms = q.toLowerCase().split(/\s+/).filter(Boolean); const results = saved.filter((article) => terms.every((term) => `${article.title} ${article.description} ${article.source} ${categoryLabel(article.category)}`.toLowerCase().includes(term))).slice(0, 10); return { query: q, results: results.map(decorate), suggestions, warning: warning(error) }; } }
export async function buildArticle(id: string): Promise<ArticleData> { if (!/^[A-Za-z0-9_-]{8,32}$/.test(id)) return { article: null, related: [], warning: "That story could not be found." }; const cached = [...cache.values()].flatMap((entry) => entry.articles).find((article) => article.id === id); const raw = cached ?? (await readArticle(id)); if (!raw) return { article: null, related: [], warning: "That story is no longer available." }; const related = (await readDb()).filter((item) => item.id !== raw.id && item.category === raw.category).sort(byDate).slice(0, 3).map(decorate); return { article: decorate(raw), related, warning: null }; }
export async function readArticle(id: string): Promise<NewsArticle | null> { const sql = await getSql(); const rows = await sql<ArticleRow>`select id, url, title, description, image_url, source, author, published_at, category from articles where id = ${id} limit 1`; return rows[0] ? fromRow(rows[0]) : null; }
