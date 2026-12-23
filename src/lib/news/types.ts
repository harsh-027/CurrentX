export const CATEGORIES = [
  { slug: "general", label: "General" },
  { slug: "world", label: "World" },
  { slug: "business", label: "Business" },
  { slug: "technology", label: "Technology" },
  { slug: "entertainment", label: "Entertainment" },
  { slug: "sports", label: "Sports" },
  { slug: "science", label: "Science" },
  { slug: "health", label: "Health" },
] as const;

export const NAV = CATEGORIES.filter((category) => category.slug !== "general");

export const COUNTRIES = [
  { code: "in", label: "India" },
  { code: "us", label: "United States" },
  { code: "gb", label: "United Kingdom" },
  { code: "au", label: "Australia" },
  { code: "ca", label: "Canada" },
  { code: "de", label: "Germany" },
  { code: "fr", label: "France" },
] as const;

export type CountryCode = (typeof COUNTRIES)[number]["code"];

export const DEFAULT_COUNTRY: CountryCode = "in";

export function isCountryCode(value: string): value is CountryCode {
  return COUNTRIES.some((country) => country.code === value);
}

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function categoryLabel(slug: string): string {
  return CATEGORIES.find((category) => category.slug === slug)?.label ?? "News";
}

export function isCategorySlug(slug: string): slug is CategorySlug {
  return CATEGORIES.some((category) => category.slug === slug);
}

export type Article = {
  id: string;
  url: string;
  title: string;
  description: string;
  imageUrl: string | null;
  source: string;
  sourceUrl?: string | null;
  sourceCountry?: string | null;
  sourceType?: "rss" | "atom" | "api" | "scrape" | null;
  author: string | null;
  publishedAt: string | null;
  category: string;
  when: string;
};

export type Publisher = {
  key: string;
  name: string;
  url: string | null;
  country: string | null;
};

export function articleMatchesPublisher(article: Article, publisher: string | undefined): boolean {
  if (!publisher) return true;
  return (article.sourceUrl || article.source) === publisher;
}

export function publishersFromArticles(articles: Article[]): Publisher[] {
  const publishers = new Map<string, Publisher>();
  for (const article of articles) {
    const name = article.source.trim();
    if (!name) continue;
    const key = article.sourceUrl || name;
    if (!publishers.has(key)) {
      publishers.set(key, {
        key,
        name,
        url: article.sourceUrl ?? null,
        country: article.sourceCountry ?? null,
      });
    }
  }
  return [...publishers.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export type HomeSection = {
  slug: string;
  label: string;
  lead: Article;
  stories: Article[];
};

export type HomeData = {
  featured: Article | null;
  supporting: Article[];
  breaking: Article[];
  flash: Article[];
  sections: HomeSection[];
  topics: string[];
  desks: { name: string; count: number }[];
  authors: { name: string; count: number }[];
  warning: string | null;
  updatedLabel: string;
};

export type SearchData = {
  query: string;
  results: Article[];
  suggestions: Article[];
  warning: string | null;
};

export type CategoryData = {
  slug: string;
  label: string;
  articles: Article[];
  warning: string | null;
};

export type ArticleData = {
  article: Article | null;
  related: Article[];
  warning: string | null;
};

export type SavedArticle = Article & { savedLabel: string };

export const THEME_BOOT = `(function(){try{if(localStorage.getItem("currentx-theme")==="dark"){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark";}}catch(e){}})();`;
