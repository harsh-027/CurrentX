import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Status, useBookmarks } from "@/components/chrome";
import { StoryRow } from "@/components/story";
import { clearHistory, listHistory } from "@/lib/library/api";
import type { SavedArticle } from "@/lib/news/types";

export const Route = createFileRoute("/library")({
  validateSearch: (search: Record<string, unknown>) => ({ tab: search.tab === "history" ? "history" : "saved" }),
  component: LibraryPage,
});

function LibraryPage() {
  const { tab } = Route.useSearch();
  const bookmarks = useBookmarks();
  const [history, setHistory] = useState<SavedArticle[]>([]);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => { void listHistory().then(setHistory).catch(() => setHistory([])); }, [tab]);
  const rows = tab === "history" ? history : bookmarks.bookmarks;

  return (
    <div className="mx-auto max-w-3xl px-4 pt-12 pb-16 md:pt-20">
      <h1 className="cx-display text-5xl md:text-7xl">Library.</h1>
      <p className="mt-4 text-sm text-muted">Saved stories and reading history stay on this browser.</p>
      <div className="mt-8 inline-flex rounded-full border border-line bg-surface p-1" role="tablist" aria-label="Library">
        <Tab to="saved" active={tab === "saved"} label="Saved" />
        <Tab to="history" active={tab === "history"} label="History" />
      </div>

      {rows.length === 0 ? (
        <Status
          title={tab === "history" ? "No reading history." : "No saved stories."}
          body={tab === "history" ? "Stories you open will be listed here." : "Save a story from the news feed and it will stay here on this browser."}
          action={<Link to="/" search={{ country: "in" }} className="text-accent">Browse news</Link>}
        />
      ) : (
        <div className="mt-8 grid gap-6">
          {rows.map((article) => (
            <div key={article.id}>
              <StoryRow article={article} />
              <p className="mt-2 pl-28 text-xs text-muted sm:pl-40">{tab === "history" ? "Opened" : "Saved"} {article.savedLabel || "recently"}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "history" && rows.length > 0 ? (
        <div className="mt-10">
          {confirmClear ? (
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="h-11 rounded-full bg-fg px-5 text-sm text-bg" onClick={() => { void clearHistory().then(() => { setHistory([]); setConfirmClear(false); }); }}>Confirm clear</button>
              <button type="button" className="h-11 px-3 text-sm text-muted" onClick={() => setConfirmClear(false)}>Cancel</button>
            </div>
          ) : <button type="button" className="h-11 text-sm text-accent" onClick={() => setConfirmClear(true)}>Clear reading history</button>}
        </div>
      ) : null}
    </div>
  );
}

function Tab({ to, active, label }: { to: "saved" | "history"; active: boolean; label: string }) {
  return <Link to="/library" search={{ tab: to }} role="tab" aria-selected={active} className={active ? "inline-flex h-9 items-center rounded-full bg-fg px-4 text-sm text-bg" : "inline-flex h-9 items-center rounded-full px-4 text-sm text-muted"}>{label}</Link>;
}
