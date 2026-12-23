import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Status, useNewsSources } from "@/components/chrome";
import { StoryRow } from "@/components/story";
import { searchNews } from "@/lib/news/api";
import { articleMatchesPublisher, DEFAULT_COUNTRY, isCountryCode } from "@/lib/news/types";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q.slice(0, 120) : "",
    country: typeof search.country === "string" && isCountryCode(search.country) ? search.country : DEFAULT_COUNTRY,
    page: typeof search.page === "number" && Number.isFinite(search.page) ? Math.max(1, Math.trunc(search.page)) : 1,
    ...(typeof search.publisher === "string" ? { publisher: search.publisher } : {}),
  }),
  loaderDeps: ({ search }) => ({ q: search.q, country: search.country, page: search.page }),
  loader: ({ deps }) => searchNews({ data: { q: deps.q, country: deps.country, page: deps.page } }),
  component: SearchPage,
});

function SearchPage() {
  const data = Route.useLoaderData();
  const { country, publisher } = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const [value, setValue] = useState(data.query);
  const { replaceFeed } = useNewsSources();
  const filteredResults = publisher ? data.results.filter((article) => articleMatchesPublisher(article, publisher)) : data.results;

  useEffect(() => {
    replaceFeed("search", [...data.results, ...data.suggestions]);
  }, [data.results, data.suggestions, replaceFeed]);

  return (
    <div className="mx-auto max-w-page px-4 pt-12 pb-16 md:pt-20">
      <h1 className="cx-display text-5xl md:text-7xl">Search.</h1>
      <form
        className="mt-8"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          void navigate({ search: { q: value.trim(), country, page: 1 } });
        }}
      >
        <label className="relative block max-w-2xl">
          <span className="sr-only">Search news</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" />
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Try a name, place, or topic"
            className="h-14 w-full rounded-full border border-line bg-surface pr-5 pl-12 text-base text-fg placeholder:text-muted"
          />
        </label>
      </form>

      {data.warning ? (
        <p className="mt-6 text-sm text-muted" role="status">
          {data.warning}
        </p>
      ) : null}

      {data.query ? (
        <p className="mt-8 text-sm text-muted">
          {filteredResults.length
            ? `${filteredResults.length} ${filteredResults.length === 1 ? "story" : "stories"} for “${data.query}”`
            : `No stories for “${data.query}”`}
        </p>
      ) : (
        <p className="mt-8 text-sm text-muted">Search the stories CurrentX has gathered, or browse what is new.</p>
      )}

      {data.query && !filteredResults.length ? (
        <Status
          title={publisher ? "No stories from this publisher." : "No matches."}
          body={publisher ? "Clear the publisher filter to browse all search results." : "Try a shorter phrase, or open a section from the menu."}
          action={
            publisher ? (
              <a href={`/search?q=${encodeURIComponent(data.query)}&country=${country}`} className="inline-flex h-11 items-center rounded-full bg-fg px-5 text-sm text-bg">
                Clear publisher filter
              </a>
            ) : undefined
          }
        />
      ) : (
        <div className="mt-8 grid max-w-3xl gap-6">
          {(data.query ? filteredResults : data.suggestions).map((article) => (
            <StoryRow key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
