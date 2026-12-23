import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import type { SavedArticle } from "@/lib/news/types";
import * as library from "./library.server";

export const listBookmarkIds = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(({ context }) => library.listBookmarkIdsFor(context.userId));
export const listBookmarks = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(({ context }) => library.listBookmarksFor(context.userId));
export const listHistory = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(({ context }) => library.listHistoryFor(context.userId));
export const toggleBookmark = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((article: SavedArticle) => article).handler(({ context, data }) => library.toggleBookmarkFor(context.userId, data));
export const recordRead = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((article: SavedArticle) => article).handler(({ context, data }) => library.recordReadFor(context.userId, data));
export const clearHistory = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(({ context }) => library.clearHistoryFor(context.userId));
