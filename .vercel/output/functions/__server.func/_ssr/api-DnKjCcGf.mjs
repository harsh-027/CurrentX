import { t as createServerRpc } from "./createServerRpc-CcwiDFzT.mjs";
import { r as createServerFn } from "./ssr.mjs";
import { n as authMiddleware } from "./middleware-DVDx28YY.mjs";
import { r as getSql } from "./db-Db4-p_mY.mjs";
// node_modules/.nitro/vite/services/ssr/assets/api-DnKjCcGf.js
function mapRow(row) {
	return {
		id: row.article_id,
		url: row.url,
		title: row.title,
		description: row.description,
		imageUrl: row.image_url,
		source: row.source,
		sourceUrl: null,
		sourceCountry: null,
		author: row.author,
		publishedAt: row.published_at,
		category: row.category,
		when: "",
		savedLabel: row.created_at || row.read_at || "recently"
	};
}
async function listBookmarkIdsFor(userId) {
	return (await (await getSql())`select article_id from bookmarks where user_id = ${userId}`).map((row) => row.article_id);
}
async function listBookmarksFor(userId) {
	return (await (await getSql())`select article_id, url, title, description, image_url, source, author, published_at, category, created_at from bookmarks where user_id = ${userId} order by created_at desc`).map(mapRow);
}
async function listHistoryFor(userId) {
	return (await (await getSql())`select article_id, url, title, description, image_url, source, author, published_at, category, read_at from reading_history where user_id = ${userId} order by read_at desc`).map(mapRow);
}
async function toggleBookmarkFor(userId, article) {
	const sql = await getSql();
	if ((await sql`select 1 from bookmarks where user_id = ${userId} and article_id = ${article.id} limit 1`).length) {
		await sql`delete from bookmarks where user_id = ${userId} and article_id = ${article.id}`;
		return false;
	}
	await sql`insert into bookmarks (user_id, article_id, url, title, description, image_url, source, author, published_at, category) values (${userId}, ${article.id}, ${article.url}, ${article.title}, ${article.description}, ${article.imageUrl}, ${article.source}, ${article.author}, ${article.publishedAt}, ${article.category}) on conflict do nothing`;
	return true;
}
async function recordReadFor(userId, article) {
	await (await getSql())`insert into reading_history (user_id, article_id, url, title, description, image_url, source, author, published_at, category, read_at) values (${userId}, ${article.id}, ${article.url}, ${article.title}, ${article.description}, ${article.imageUrl}, ${article.source}, ${article.author}, ${article.publishedAt}, ${article.category}, now()) on conflict (user_id, article_id) do update set read_at = now()`;
}
async function clearHistoryFor(userId) {
	await (await getSql())`delete from reading_history where user_id = ${userId}`;
}
var listBookmarkIds_createServerFn_handler = createServerRpc({
	id: "fc678425d1bd40a13a61f4846c3c35de9be292491cae01b4e852711155d1cd42",
	name: "listBookmarkIds",
	filename: "src/lib/library/api.ts"
}, (opts) => listBookmarkIds.__executeServer(opts));
var listBookmarkIds = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listBookmarkIds_createServerFn_handler, ({ context }) => listBookmarkIdsFor(context.userId));
var listBookmarks_createServerFn_handler = createServerRpc({
	id: "59a3aa9faa366410d96cd60996179059715ea499f9628a44fca247401cfa91a1",
	name: "listBookmarks",
	filename: "src/lib/library/api.ts"
}, (opts) => listBookmarks.__executeServer(opts));
var listBookmarks = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listBookmarks_createServerFn_handler, ({ context }) => listBookmarksFor(context.userId));
var listHistory_createServerFn_handler = createServerRpc({
	id: "2026adfbf5d8bd27d9410ce759fc3aae4a6665f73962e1d67eabe6251f06d3cc",
	name: "listHistory",
	filename: "src/lib/library/api.ts"
}, (opts) => listHistory.__executeServer(opts));
var listHistory = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(listHistory_createServerFn_handler, ({ context }) => listHistoryFor(context.userId));
var toggleBookmark_createServerFn_handler = createServerRpc({
	id: "5ac81cef4024ecac9b40885064c475632bf3465989a54894b2de5d199db90e15",
	name: "toggleBookmark",
	filename: "src/lib/library/api.ts"
}, (opts) => toggleBookmark.__executeServer(opts));
var toggleBookmark = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((article) => article).handler(toggleBookmark_createServerFn_handler, ({ context, data }) => toggleBookmarkFor(context.userId, data));
var recordRead_createServerFn_handler = createServerRpc({
	id: "773a61068e01f08a40841b580300d00ccb5e567bdcf75a023d6c7bad326e11b3",
	name: "recordRead",
	filename: "src/lib/library/api.ts"
}, (opts) => recordRead.__executeServer(opts));
var recordRead = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((article) => article).handler(recordRead_createServerFn_handler, ({ context, data }) => recordReadFor(context.userId, data));
var clearHistory_createServerFn_handler = createServerRpc({
	id: "19180294fde9cbb4186d816f26e49f645cec98e61e82a728f31cea17825b7f5c",
	name: "clearHistory",
	filename: "src/lib/library/api.ts"
}, (opts) => clearHistory.__executeServer(opts));
var clearHistory = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(clearHistory_createServerFn_handler, ({ context }) => clearHistoryFor(context.userId));
export { clearHistory_createServerFn_handler, listBookmarkIds_createServerFn_handler, listBookmarks_createServerFn_handler, listHistory_createServerFn_handler, recordRead_createServerFn_handler, toggleBookmark_createServerFn_handler };
