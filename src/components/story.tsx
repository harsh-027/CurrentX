import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Bookmark, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useBookmarks } from "@/components/chrome";
import { cn } from "@/lib/cn";
import { categoryLabel, type Article } from "@/lib/news/types";

function Media({
  article,
  className,
  priority = false,
}: {
  article: Article;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (!article.imageUrl || failed) {
    return (
      <div className={cn("flex h-full w-full items-end bg-ink p-5 text-paper", className)}>
        <span className="cx-display text-2xl">{article.source || "CurrentX"}</span>
      </div>
    );
  }
  return (
    <img
      src={article.imageUrl}
      alt=""
      width={1600}
      height={1000}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn("cx-media-image block h-full w-full object-cover", className)}
    />
  );
}

export function SaveButton({ article, floating = false }: { article: Article; floating?: boolean }) {
  const bookmarks = useBookmarks();
  const className = floating
    ? "grid size-11 place-items-center rounded-full bg-paper text-ink shadow-none"
    : "inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm";

  const saved = bookmarks.has(article.id);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? "Remove saved story" : "Save story"}
      disabled={bookmarks.pendingId === article.id}
      onClick={() => void bookmarks.toggle(article)}
      className={className}
    >
      <Bookmark className={cn("size-4", saved && "fill-accent text-accent")} />
      {floating ? null : <span>{saved ? "Saved" : "Save"}</span>}
    </button>
  );
}

function Meta({ article, tone = "light" }: { article: Article; tone?: "light" | "dark" }) {
  return (
    <p className={cn("text-xs", tone === "dark" ? "text-band-fg/70" : "text-muted")}>
      {categoryLabel(article.category)}
      {article.source ? ` · ${article.source}` : ""}
      {article.when ? ` · ${article.when}` : ""}
    </p>
  );
}

export function StoryTile({ article, showSave = true }: { article: Article; showSave?: boolean }) {
  return (
    <article className="group relative min-w-0">
      <Link
        to="/article/$id"
        params={{ id: article.id }}
        className="block rounded-tile focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {article.imageUrl ? <div className="cx-card-shadow cx-media aspect-[16/9] max-h-44 overflow-hidden rounded-tile bg-transparent"><Media article={article} className="transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none" /></div> : null}
        <div className={article.imageUrl ? "pt-3" : "rounded-card border border-line bg-surface p-4"}>
          <h3 className="cx-display text-xl leading-tight">{article.title}</h3>
          {article.description ? <p className="cx-pretty mt-2 line-clamp-2 text-sm text-muted">{article.description}</p> : null}
          <div className="mt-2"><Meta article={article} /></div>
        </div>
      </Link>
      {showSave ? <div className="absolute right-3 top-3"><SaveButton article={article} floating /></div> : null}
    </article>
  );
}

export function StoryRow({ article, dark = false }: { article: Article; dark?: boolean }) {
  return (
    <article className={article.imageUrl ? "grid min-w-0 grid-cols-[6.5rem_1fr] gap-3 sm:grid-cols-[8rem_1fr]" : "min-w-0 rounded-card border border-line bg-bg p-4"}>
      {article.imageUrl ? <Link to="/article/$id" params={{ id: article.id }} className="cx-card-shadow cx-media block aspect-[4/3] overflow-hidden rounded-card bg-transparent"><Media article={article} /></Link> : null}
      <div className="min-w-0">
        <Meta article={article} tone={dark ? "dark" : "light"} />
        <h3 className="cx-display mt-1 text-lg">
          <Link to="/article/$id" params={{ id: article.id }} className="hover:opacity-70">
            {article.title}
          </Link>
        </h3>
        {article.description ? (
          <p className={cn("cx-pretty mt-2 line-clamp-2 text-sm", dark ? "text-band-fg/75" : "text-muted")}>
            {article.description}
          </p>
        ) : null}
      </div>
    </article>
  );
}

export function FlashItem({ article, index }: { article: Article; index: number }) {
  return (
    <li>
      <Link to="/article/$id" params={{ id: article.id }} className="flex gap-3 py-3">
        <span className="w-6 shrink-0 text-xs tabular-nums text-band-fg/50">{String(index + 1).padStart(2, "0")}</span>
        <span>
          <span className="block text-sm leading-5">{article.title}</span>
          <span className="mt-1 block text-xs text-band-fg/60">
            {article.source}
            {article.when ? ` · ${article.when}` : ""}
          </span>
        </span>
      </Link>
    </li>
  );
}

export function ContinueLink({ article }: { article: Article }) {
  if (!article.url) return null;
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg"
    >
      Continue at {article.source || "the publisher"}
      <ArrowUpRight className="size-4" />
    </a>
  );
}

export function ReadLink({ article, label = "Read story" }: { article: Article; label?: string }) {
  return (
    <Link to="/article/$id" params={{ id: article.id }} className="inline-flex items-center gap-1 text-sm text-accent">
      {label}
      <ChevronRight className="size-4" />
    </Link>
  );
}
