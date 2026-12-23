import { createServerFn } from "@tanstack/react-start";
import { DEFAULT_COUNTRY, isCountryCode, type ArticleData, type CategoryData, type HomeData, type SearchData } from "@/lib/news/types";

function emptyHome(warning: string): HomeData {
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
    updatedLabel: "Unavailable",
  };
}

export const getHome = createServerFn({ method: "GET" })
  .validator((input: { refresh?: boolean; country?: string } | undefined) => ({
    refresh: Boolean(input?.refresh),
    country: input?.country && isCountryCode(input.country) ? input.country : DEFAULT_COUNTRY,
  }))
  .handler(async ({ data }): Promise<HomeData> => {
    try {
      const { buildHome } = await import("./catalog.server");
      return await buildHome(data.refresh, data.country);
    } catch (error) {
      console.error("[news] home failed", error);
      return emptyHome("News could not be loaded. Try refresh.");
    }
  });

export const getCategory = createServerFn({ method: "GET" })
  .validator((input: { slug?: string; country?: string } | undefined) => ({
    slug: (input?.slug ?? "").slice(0, 40),
    country: input?.country && isCountryCode(input.country) ? input.country : DEFAULT_COUNTRY,
  }))
  .handler(async ({ data }): Promise<CategoryData> => {
    try {
      const { buildCategory } = await import("./catalog.server");
      return await buildCategory(data.slug, data.country);
    } catch (error) {
      console.error("[news] category failed", error);
      return { slug: data.slug, label: "News", articles: [], warning: "That section could not be loaded." };
    }
  });

export const searchNews = createServerFn({ method: "GET" })
  .validator((input: { q?: string; country?: string; page?: number } | undefined) => ({
    q: (input?.q ?? "").replace(/\s+/g, " ").trim().slice(0, 200),
    country: input?.country && isCountryCode(input.country) ? input.country : DEFAULT_COUNTRY,
    page: Number.isFinite(input?.page) ? Math.min(100, Math.max(1, Math.trunc(input?.page as number))) : 1,
  }))
  .handler(async ({ data }): Promise<SearchData> => {
    try {
      const { buildSearch } = await import("./catalog.server");
      return await buildSearch(data.q, data.country, data.page);
    } catch (error) {
      console.error("[news] search failed", error);
      return { query: data.q, results: [], suggestions: [], warning: "Search could not be completed." };
    }
  });

export const getArticle = createServerFn({ method: "GET" })
  .validator((input: { id?: string } | undefined) => ({
    id: (input?.id ?? "").slice(0, 40),
  }))
  .handler(async ({ data }): Promise<ArticleData> => {
    try {
      const { buildArticle } = await import("./catalog.server");
      return await buildArticle(data.id);
    } catch (error) {
      console.error("[news] article failed", error);
      return { article: null, related: [], warning: "This story could not be opened." };
    }
  });
