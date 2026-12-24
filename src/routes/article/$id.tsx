import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Status } from "@/components/chrome";
import { ContinueLink, SaveButton, StoryTile } from "@/components/story";
import { recordRead } from "@/lib/library/api";
import { getArticle } from "@/lib/news/api";
import { categoryLabel } from "@/lib/news/types";

export const Route = createFileRoute("/article/$id")({
  loader: ({ params }) => getArticle({ data: { id: params.id } }),
  component: ArticlePage,
});

function ArticlePage() {
  const data = Route.useLoaderData();
  const article = data.article;

  useEffect(() => {
    if (!article) return;
    void recordRead({ data: { ...article, savedLabel: "recently" } }).catch(() => undefined);
  }, [article?.id]);

  if (!article) {
    return (
      <Status
        title="Story unavailable."
        body={data.warning ?? "This story is no longer in the feed."}
        action={
          <Link to="/" search={{ country: "in" }} className="text-accent">
            Back to news
          </Link>
        }
      />
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 pt-10 pb-8 md:pt-16">
      <Link
        to="/category/$slug"
        params={{ slug: article.category }}
        search={{ country: "in" }}
        className="inline-flex items-center gap-1 text-sm text-accent"
      >
        <ChevronLeft className="size-4" />
        {categoryLabel(article.category)}
      </Link>
      <h1 className="cx-display mt-5 text-4xl sm:text-5xl md:text-6xl">{article.title}</h1>
      <p className="mt-5 text-sm text-muted">
        {article.source || "Publisher"}
        {article.author ? ` · ${article.author}` : ""}
        {article.when ? ` · ${article.when}` : ""}
      </p>
      <div className="mt-6">
      <SaveButton article={article} />
      </div>
      <Figure article={article} />
      <p className="cx-pretty mt-8 text-xl leading-relaxed">
        {article.description || "The publisher did not include a summary for this story."}
      </p>
      <p className="mt-4 text-sm text-muted">
        This is the publisher’s summary, not the full article. CurrentX does not rewrite or extend it.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <ContinueLink article={article} />
      </div>
      {data.related.length ? (
        <section className="mt-16 border-t border-line pt-10">
          <h2 className="cx-display text-3xl">Related.</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {data.related.map((item) => (
              <StoryTile key={item.id} article={item} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}

function Figure({ article }: { article: NonNullable<ReturnType<typeof Route.useLoaderData>["article"]> }) {
  const [failed, setFailed] = useState(false);
  if (!article.imageUrl || failed) {
    return (
      <div className="cx-card-shadow cx-hero-media mt-8 max-h-[18rem] flex items-end rounded-tile bg-ink p-6 text-paper sm:max-h-[26rem]">
        <span className="cx-display text-3xl">{article.source || "CurrentX"}</span>
      </div>
    );
  }
  return (
    <div className="cx-card-shadow cx-hero-media mt-8 max-h-[18rem] overflow-hidden rounded-tile bg-transparent sm:max-h-[26rem]">
      <img
        src={article.imageUrl}
        alt=""
        width={1600}
        height={1000}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="cx-media-image block h-full w-full object-cover"
      />
    </div>
  );
}
