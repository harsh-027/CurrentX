import { getSql } from "@/lib/db";
import type { SavedArticle } from "@/lib/news/types";

type Row = { article_id: string; url: string; title: string; description: string; image_url: string | null; source: string; author: string | null; published_at: string | null; category: string; created_at?: string; read_at?: string };

function mapRow(row: Row): SavedArticle {
  return { id: row.article_id, url: row.url, title: row.title, description: row.description, imageUrl: row.image_url, source: row.source, sourceUrl: null, sourceCountry: null, author: row.author, publishedAt: row.published_at, category: row.category, when: "", savedLabel: row.created_at || row.read_at || "recently" };
}

export async function listBookmarkIdsFor(userId: string) {
  const sql = await getSql();
  const rows = await sql<{ article_id: string }>`select article_id from bookmarks where user_id = ${userId}`;
  return rows.map((row) => row.article_id);
}

export async function listBookmarksFor(userId: string) {
  const sql = await getSql();
  const rows = await sql<Row>`select article_id, url, title, description, image_url, source, author, published_at, category, created_at from bookmarks where user_id = ${userId} order by created_at desc`;
  return rows.map(mapRow);
}

export async function listHistoryFor(userId: string) {
  const sql = await getSql();
  const rows = await sql<Row>`select article_id, url, title, description, image_url, source, author, published_at, category, read_at from reading_history where user_id = ${userId} order by read_at desc`;
  return rows.map(mapRow);
}

export async function toggleBookmarkFor(userId: string, article: SavedArticle) {
  const sql = await getSql();
  const existing = await sql`select 1 from bookmarks where user_id = ${userId} and article_id = ${article.id} limit 1`;
  if (existing.length) {
    await sql`delete from bookmarks where user_id = ${userId} and article_id = ${article.id}`;
    return false;
  }
  await sql`insert into bookmarks (user_id, article_id, url, title, description, image_url, source, author, published_at, category) values (${userId}, ${article.id}, ${article.url}, ${article.title}, ${article.description}, ${article.imageUrl}, ${article.source}, ${article.author}, ${article.publishedAt}, ${article.category}) on conflict do nothing`;
  return true;
}

export async function recordReadFor(userId: string, article: SavedArticle) {
  const sql = await getSql();
  await sql`insert into reading_history (user_id, article_id, url, title, description, image_url, source, author, published_at, category, read_at) values (${userId}, ${article.id}, ${article.url}, ${article.title}, ${article.description}, ${article.imageUrl}, ${article.source}, ${article.author}, ${article.publishedAt}, ${article.category}, now()) on conflict (user_id, article_id) do update set read_at = now()`;
}

export async function clearHistoryFor(userId: string) {
  const sql = await getSql();
  await sql`delete from reading_history where user_id = ${userId}`;
}
