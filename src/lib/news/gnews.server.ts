import { createHash } from "node:crypto";
import { env } from "@/lib/env.server";
import type { CategorySlug, CountryCode } from "@/lib/news/types";

const GNEWS_URL = "https://gnews.io/api/v4";
const REQUEST_TIMEOUT_MS = 8_000;
const MAX_RETRIES = 1;

export type NewsArticle = {
  id: string;
  url: string;
  title: string;
  description: string;
  imageUrl: string | null;
  source: string;
  sourceUrl: string | null;
  sourceCountry: string | null;
  author: string | null;
  publishedAt: string | null;
  category: CategorySlug;
};

type GNewsArticle = {
  title?: string | null;
  description?: string | null;
  content?: string | null;
  url?: string | null;
  image?: string | null;
  publishedAt?: string | null;
  source?: { name?: string | null; url?: string | null; country?: string | null } | null;
};

type GNewsResponse = { articles?: GNewsArticle[]; errors?: string[] | Record<string, string> };

export class GNewsApiError extends Error {
  readonly status: number;
  readonly retryable: boolean;

  constructor(message: string, status = 500, retryable = false) {
    super(message);
    this.name = "GNewsApiError";
    this.status = status;
    this.retryable = retryable;
  }
}

function cleanText(value: string | null | undefined, max: number): string {
  const text = value?.replace(/\s+/g, " ").trim() ?? "";
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

function iso(value: string | null | undefined): string | null {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
}

function articleId(url: string): string {
  return createHash("sha256").update(url).digest("base64url").slice(0, 16);
}

function canonicalUrl(value: string): string {
  try {
    const url = new URL(value);
    url.hash = "";
    for (const key of [...url.searchParams.keys()]) if (/^(utm_|fbclid|gclid|mc_)/i.test(key)) url.searchParams.delete(key);
    return url.toString().replace(/\/$/, "");
  } catch {
    return value;
  }
}

function errorMessage(status: number, body: GNewsResponse): string {
  const errors = body.errors;
  const detail = Array.isArray(errors) ? errors[0] : errors ? Object.values(errors)[0] : undefined;
  if (status === 400) return detail || "GNews rejected the request. Check the query and filters.";
  if (status === 401) return "GNews API key is invalid.";
  if (status === 403) return detail || "GNews access is forbidden. Verify the account or quota.";
  if (status === 429) return "GNews rate limit reached. Please try again shortly.";
  if (status === 503 || status >= 500) return "GNews is temporarily unavailable. Please try again shortly.";
  return detail || `GNews request failed (${status}).`;
}

function mapArticle(item: GNewsArticle, category: CategorySlug): NewsArticle | null {
  const url = item.url?.trim();
  const title = cleanText(item.title, 220);
  if (!url || !title || !/^https?:\/\//i.test(url)) return null;
  const canonical = canonicalUrl(url);
  return {
    id: articleId(canonical),
    url,
    title,
    description: cleanText(item.description || item.content, 600),
    imageUrl: item.image?.trim() || null,
    source: cleanText(item.source?.name, 120),
    sourceUrl: item.source?.url?.trim() || null,
    sourceCountry: item.source?.country?.trim() || null,
    author: null,
    publishedAt: iso(item.publishedAt),
    category,
  };
}

function bounded(value: number | undefined, minimum: number, maximum: number, fallback: number): number {
  return Number.isFinite(value) ? Math.min(maximum, Math.max(minimum, Math.trunc(value as number))) : fallback;
}

async function wait(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

async function request(path: "top-headlines" | "search", params: Record<string, string>): Promise<GNewsResponse> {
  const key = env("GNEWS_API_KEY");
  if (!key) throw new GNewsApiError("GNews API is not configured. Add GNEWS_API_KEY to the server environment.", 503);
  const url = new URL(`${GNEWS_URL}/${path}`);
  Object.entries({ ...params, apikey: key }).forEach(([name, value]) => url.searchParams.set(name, value));

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      const response = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
      const body = (await response.json().catch(() => ({}))) as GNewsResponse;
      if (response.ok) return body;
      const retryable = response.status === 429 || response.status === 500 || response.status === 503;
      if (retryable && attempt < MAX_RETRIES) { await wait(1_000 * (attempt + 1)); continue; }
      throw new GNewsApiError(errorMessage(response.status, body), response.status, retryable);
    } catch (error) {
      if (error instanceof GNewsApiError) throw error;
      if (attempt < MAX_RETRIES) { await wait(1_000 * (attempt + 1)); continue; }
      throw new GNewsApiError("GNews request timed out or could not be reached.", 408, true);
    }
  }
  throw new GNewsApiError("GNews request failed.", 500);
}

export async function fetchTopHeadlines({ country, category, page = 1, max = 10 }: { country: CountryCode; category: CategorySlug; page?: number; max?: number }): Promise<NewsArticle[]> {
  const body = await request("top-headlines", { category, country, lang: "en", page: String(bounded(page, 1, 100, 1)), max: String(bounded(max, 1, 10, 10)) });
  return (body.articles ?? []).map((article) => mapArticle(article, category)).filter((article): article is NewsArticle => Boolean(article));
}

export async function searchArticles({ query, country, page = 1, max = 10 }: { query: string; country: CountryCode; page?: number; max?: number }): Promise<NewsArticle[]> {
  const body = await request("search", { q: query.slice(0, 200), country, lang: "en", sortby: "publishedAt", page: String(bounded(page, 1, 100, 1)), max: String(bounded(max, 1, 10, 10)) });
  return (body.articles ?? []).map((article) => mapArticle(article, "general")).filter((article): article is NewsArticle => Boolean(article));
}
