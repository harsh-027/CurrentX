import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Status, useNewsSources } from "@/components/chrome";
import { FlashItem, ReadLink, StoryTile } from "@/components/story";
import { getHome } from "@/lib/news/api";
import { articleMatchesPublisher, DEFAULT_COUNTRY, isCountryCode, type Article, type HomeData } from "@/lib/news/types";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({ country: typeof search.country === "string" && isCountryCode(search.country) ? search.country : DEFAULT_COUNTRY, ...(typeof search.publisher === "string" ? { publisher: search.publisher } : {}) }),
  loaderDeps: ({ search }) => ({ country: search.country }),
  loader: ({ deps }) => getHome({ data: { refresh: false, country: deps.country } }),
  component: HomePage,
});

function HomePage() {
  const initial = Route.useLoaderData();
  const { country, publisher } = Route.useSearch();
  const { replaceFeed } = useNewsSources();
  const [data, setData] = useState<HomeData>(initial);
  const [refreshing, setRefreshing] = useState(false);
  const [visibleCount, setVisible] = useState(5);
  useEffect(() => setData(initial), [initial]);
  useEffect(() => replaceFeed("home", allHomeArticles(data)), [data, replaceFeed]);

  async function refresh() {
    setRefreshing(true);
    try { setData(await getHome({ data: { refresh: true, country } })); } finally { setRefreshing(false); }
  }

  const filteredData = filterHomeData(data, publisher);
  if (!filteredData.featured) return <Status title={publisher ? "No stories from this publisher." : "No stories yet."} body={publisher ? "Clear the publisher filter to browse all available stories." : data.warning ?? "CurrentX could not reach the news feeds."} action={publisher ? <Link to="/" search={{ country, publisher: undefined }} className="inline-flex h-11 items-center rounded-full bg-fg px-5 text-sm text-bg">Clear publisher filter</Link> : <button type="button" className="h-11 rounded-full bg-fg px-5 text-sm text-bg" onClick={() => void refresh()}>{refreshing ? "Refreshing" : "Try again"}</button>} />;

  const featured = filteredData.featured;
  const sections = filteredData.sections.slice(0, visibleCount);
  return <div>
    <section className="mx-auto max-w-page px-4 pt-9 pb-7 md:pt-12">
      <div className="flex items-center justify-between gap-4"><p className="text-sm text-muted">Top story</p><p className="text-xs text-muted">{data.updatedLabel}<button type="button" className="ml-3 text-accent" onClick={() => void refresh()} disabled={refreshing}>{refreshing ? "Refreshing" : "Refresh"}</button></p></div>
      {data.warning ? <p className="mt-3 rounded-card border border-line bg-surface px-4 py-3 text-sm text-muted" role="status">{data.warning}</p> : null}
      <div className="mt-3 grid items-center gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(17rem,.72fr)] lg:gap-8"><div><h1 className="cx-display max-w-4xl text-3xl sm:text-5xl lg:text-6xl"><Link to="/article/$id" params={{ id: featured.id }} className="hover:text-muted">{featured.title}</Link></h1>{featured.description ? <p className="cx-pretty mt-3 max-w-2xl text-base text-muted md:text-lg">{featured.description}</p> : null}<div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2"><ReadLink article={featured} /><p className="text-sm text-muted">{featured.source}{featured.author ? ` · ${featured.author}` : ""}{featured.when ? ` · ${featured.when}` : ""}</p></div></div>{featured.imageUrl ? <Link to="/article/$id" params={{ id: featured.id }} className="cx-card-shadow block aspect-[16/10] max-h-[17rem] overflow-hidden rounded-tile bg-transparent lg:aspect-[4/3]"><HeroImage article={featured} /></Link> : <div className="rounded-tile border border-line bg-surface p-5"><p className="text-sm text-muted">Top story</p><p className="cx-display mt-2 text-2xl">{featured.source || "CurrentX"}</p></div>}</div>
    </section>

    {filteredData.supporting.length ? <section className="mx-auto max-w-page px-4 pb-9" aria-label="Latest news"><div className="mb-4 flex items-end justify-between gap-4 pb-3"><h2 className="cx-display text-3xl md:text-4xl">Latest news.</h2><Link to="/search" search={{ q: "", country, page: 1 }} className="text-sm text-accent">See all</Link></div><div className="grid items-start gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">{filteredData.supporting.map((article) => <StoryTile key={article.id} article={article} showSave={false} />)}</div></section> : null}
    {filteredData.topics.length ? <section className="mx-auto max-w-page px-4 pb-8"><h2 className="text-sm text-muted">Trending</h2><ul className="mt-3 flex flex-wrap gap-2">{filteredData.topics.map((topic) => <li key={topic}><Link to="/search" search={{ q: topic, country, page: 1 }} className="inline-flex h-9 items-center rounded-full border border-line bg-surface px-4 text-sm hover:border-fg">{topic}</Link></li>)}</ul></section> : null}

    <section className="bg-band text-band-fg"><div className="mx-auto grid max-w-page gap-8 px-4 py-10 lg:grid-cols-12 lg:py-12"><div className="lg:col-span-8"><h2 className="cx-display text-4xl md:text-5xl">Breaking.</h2><div className="mt-5 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">{filteredData.breaking.map((article) => <article key={article.id} className="min-w-0 rounded-card border border-band-fg/10 bg-band-fg/[.04] p-4">{article.imageUrl ? <Link to="/article/$id" params={{ id: article.id }} className="cx-card-shadow mb-3 block aspect-[16/9] overflow-hidden rounded-card bg-transparent"><BreakImage article={article} /></Link> : null}<h3 className="cx-display line-clamp-3 text-xl"><Link to="/article/$id" params={{ id: article.id }}>{article.title}</Link></h3><p className="mt-2 text-xs text-band-fg/70">{article.source}{article.when ? ` · ${article.when}` : ""}</p></article>)}</div></div><aside className="lg:col-span-4"><h2 className="text-sm text-band-fg/70">Now</h2><ol className="mt-1 divide-y divide-band-fg/15">{filteredData.flash.map((article, index) => <FlashItem key={article.id} article={article} index={index} />)}</ol></aside></div></section>

    {sections.map((section, index) => { const articles = [section.lead, ...section.stories]; return <section key={section.slug} className={index % 2 === 0 ? "bg-surface" : "bg-bg"}><div className="mx-auto max-w-page px-4 py-10 md:py-12"><div className="flex items-end justify-between gap-4"><h2 className="cx-display text-4xl md:text-5xl">{section.label}.</h2><Link to="/category/$slug" params={{ slug: section.slug }} search={{ country }} className="inline-flex items-center gap-1 pb-1 text-sm text-accent">See all<ChevronRight className="size-4" /></Link></div><div className="mt-5 grid items-start gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">{articles.map((article) => <StoryTile key={article.id} article={article} showSave={false} />)}</div></div></section>; })}
    {visibleCount < filteredData.sections.length ? <div className="mx-auto max-w-page px-4 py-8 text-center"><button type="button" className="h-11 rounded-full border border-line px-5 text-sm" onClick={() => setVisible((count) => count + 5)}>Show more sections</button></div> : null}
  </div>;
}

function allHomeArticles(data: HomeData): Article[] { return [data.featured, ...data.supporting, ...data.breaking, ...data.flash, ...data.sections.flatMap((section) => [section.lead, ...section.stories])].filter((article): article is Article => Boolean(article)); }
function filterHomeData(data: HomeData, publisher: string | undefined): HomeData { if (!publisher) return data; const filter = (article: Article) => articleMatchesPublisher(article, publisher); return { ...data, featured: data.featured && filter(data.featured) ? data.featured : null, supporting: data.supporting.filter(filter), breaking: data.breaking.filter(filter), flash: data.flash.filter(filter), sections: data.sections.map((section) => ({ ...section, lead: filter(section.lead) ? section.lead : null, stories: section.stories.filter(filter) })).filter((section): section is HomeData["sections"][number] => Boolean(section.lead)) }; }
function HeroImage({ article }: { article: Article }) { return <Frame article={article} priority />; }
function BreakImage({ article }: { article: Article }) { return <Frame article={article} />; }
function Frame({ article, priority = false }: { article: Article; priority?: boolean }) { const [failed, setFailed] = useState(false); if (!article.imageUrl || failed) return <div className="flex h-full min-h-0 items-end bg-ink p-5 text-paper"><span className="cx-display text-2xl">{article.source || "CurrentX"}</span></div>; return <img src={article.imageUrl} alt="" width={960} height={600} loading={priority ? "eager" : "lazy"} decoding="async" referrerPolicy="no-referrer" onError={() => setFailed(true)} className="cx-media-image block h-full w-full object-cover" />; }
