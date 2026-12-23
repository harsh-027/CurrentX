import { createFileRoute, Link } from "@tanstack/react-router";
import { Status, useNewsSources } from "@/components/chrome";
import { StoryTile } from "@/components/story";
import { getCategory } from "@/lib/news/api";
import { articleMatchesPublisher, DEFAULT_COUNTRY, isCountryCode } from "@/lib/news/types";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/category/$slug")({
  validateSearch: (search: Record<string, unknown>) => ({
    country: typeof search.country === "string" && isCountryCode(search.country) ? search.country : DEFAULT_COUNTRY,
    ...(typeof search.publisher === "string" ? { publisher: search.publisher } : {}),
  }),
  loaderDeps: ({ search }) => ({ country: search.country }),
  loader: ({ params, deps }) => getCategory({ data: { slug: params.slug, country: deps.country } }),
  component: CategoryPage,
});

function CategoryPage() {
  const data = Route.useLoaderData();
  const { country, publisher } = Route.useSearch();
  const { replaceFeed } = useNewsSources();
  const [count, setCount] = useState(9);
  const filteredArticles = publisher ? data.articles.filter((article) => articleMatchesPublisher(article, publisher)) : data.articles;
  const articles = filteredArticles.slice(0, count);

  useEffect(() => {
    replaceFeed(data.slug, data.articles);
  }, [data.articles, data.slug, replaceFeed]);

  return (
    <div className="mx-auto max-w-page px-4 pt-12 pb-8 md:pt-20">
      <p className="text-sm text-muted">
        <Link to="/" search={{ country: "in" }} className="hover:underline">
          News
        </Link>
      </p>
      <h1 className="cx-display mt-3 text-5xl md:text-7xl">{data.label}.</h1>
      {data.warning && !data.articles.length ? (
        <Status title="Nothing in this section." body={data.warning} />
      ) : (
        <>
          {data.warning ? (
            <p className="mt-6 text-sm text-muted" role="status">
              {data.warning}
            </p>
          ) : null}
          {publisher && !filteredArticles.length ? (
            <Status
              title="No stories from this publisher."
              body="Clear the publisher filter to browse this section again."
              action={
                <Link to="/category/$slug" params={{ slug: data.slug }} search={{ country, publisher: undefined }} className="inline-flex h-11 items-center rounded-full bg-fg px-5 text-sm text-bg">
                  Clear publisher filter
                </Link>
              }
            />
          ) : (
            <>
              <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {articles.map((article) => (
                  <StoryTile key={article.id} article={article} />
                ))}
              </div>
              {count < filteredArticles.length ? (
                <div className="py-12 text-center">
                  <button type="button" className="h-11 rounded-full border border-line px-5 text-sm" onClick={() => setCount((value) => value + 9)}>
                    Show more
                  </button>
                </div>
              ) : null}
            </>
          )}
        </>
      )}
    </div>
  );
}
