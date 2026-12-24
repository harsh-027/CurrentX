import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { listBookmarkIds, listBookmarks, toggleBookmark } from "@/lib/library/api";
import { UserButton } from "@/lib/auth/gates";
import MorphicNavbar from "@/components/kokonutui/morphic-navbar";
import { MegaMenu, type MegaMenuColumn } from "@/components/mega-menu";
import { CATEGORIES, publishersFromArticles, type Article, type Publisher } from "@/lib/news/types";
import type { SavedArticle } from "@/lib/news/types";

type ThemeName = "light" | "dark";

const ThemeContext = createContext<{ theme: ThemeName; setTheme: (theme: ThemeName) => void }>({
  theme: "light",
  setTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>("light");

  useEffect(() => {
    const stored = localStorage.getItem("currentx-theme");
    const next: ThemeName = stored === "dark" || document.documentElement.classList.contains("dark") ? "dark" : "light";
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
    setThemeState(next);
  }, []);

  const setTheme = (next: ThemeName) => {
    localStorage.setItem("currentx-theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
    setThemeState(next);
  };

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

type BookmarkApi = {
  has: (id: string) => boolean;
  toggle: (article: Article) => Promise<void>;
  pendingId: string | null;
  note: string | null;
  bookmarks: SavedArticle[];
};

const BookmarkContext = createContext<BookmarkApi>({
  has: () => false,
  toggle: async () => {},
  pendingId: null,
  note: null,
  bookmarks: [],
});

export function useBookmarks() {
  return useContext(BookmarkContext);
}

function BookmarkProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<Set<string>>(new Set());
  const [bookmarks, setBookmarks] = useState<SavedArticle[]>([]);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    void Promise.all([listBookmarkIds(), listBookmarks()]).then(([savedIds, saved]) => {
      setIds(new Set(savedIds));
      setBookmarks(saved);
    }).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!note) return;
    const timer = window.setTimeout(() => setNote(null), 4000);
    return () => window.clearTimeout(timer);
  }, [note]);

  const api = useMemo<BookmarkApi>(
    () => ({
      has: (id) => ids.has(id),
      pendingId,
      note,
      bookmarks,
      toggle: async (article) => {
        const id = article.id;
        setPendingId(id);
        try {
          const isSaved = await toggleBookmark({ data: { ...article, savedLabel: "recently" } });
          const [nextIds, next] = await Promise.all([listBookmarkIds(), listBookmarks()]);
          setBookmarks(next);
          setIds(new Set(nextIds));
          setNote(isSaved ? "Story saved." : "Story removed from saved stories.");
        } catch (error) {
          setNote(error instanceof Error ? error.message : "Could not update that save.");
        } finally {
          setPendingId(null);
        }
      },
    }),
    [bookmarks, ids, note, pendingId],
  );

  return <BookmarkContext.Provider value={api}>{children}</BookmarkContext.Provider>;
}

type NewsSourcesApi = {
  feeds: Record<string, Article[]>;
  replaceFeed: (key: string, articles: Article[]) => void;
};

type MegaMenuConfig = {
  label: string;
  description: string;
  feedKey: string;
  route: string;
  columns: MegaMenuColumn[];
};

const MEGA_MENUS: Record<string, MegaMenuConfig> = {
  "/": {
    label: "Home",
    description: "A quick view of the stories shaping the current feed.",
    feedKey: "home",
    route: "/",
    columns: [
      { title: "Explore", items: ["Top Stories", "Latest Updates"] },
      { title: "Now", items: ["Trending News", "Publishers"] },
    ],
  },
  "/category/general": {
    label: "India",
    description: "National stories and the publishers appearing in the India feed.",
    feedKey: "general",
    route: "/category/general",
    columns: [
      { title: "India", items: ["National News", "Politics"] },
      { title: "Economy", items: ["Economy", "Latest Updates"] },
    ],
  },
  "/category/world": {
    label: "World",
    description: "Global affairs, international politics, and world economy coverage.",
    feedKey: "world",
    route: "/category/world",
    columns: [
      { title: "Global", items: ["Global Affairs", "International Politics"] },
      { title: "Economy", items: ["World Economy", "Latest Updates"] },
    ],
  },
  "/category/technology": {
    label: "Technology",
    description: "The ideas, tools, and risks changing how we live and work.",
    feedKey: "technology",
    route: "/category/technology",
    columns: [
      { title: "Explore", items: ["Artificial Intelligence", "Gadgets"] },
      { title: "Build", items: ["Software", "Cybersecurity"] },
    ],
  },
  "/category/business": {
    label: "Business",
    description: "Markets, startups, finance, and the economy in motion.",
    feedKey: "business",
    route: "/category/business",
    columns: [
      { title: "Markets", items: ["Markets", "Economy"] },
      { title: "Build", items: ["Startups", "Finance"] },
    ],
  },
};

const NewsSourcesContext = createContext<NewsSourcesApi>({
  feeds: {},
  replaceFeed: () => {},
});

export function useNewsSources() {
  return useContext(NewsSourcesContext);
}

function NewsSourcesProvider({ children }: { children: ReactNode }) {
  const [feeds, setFeeds] = useState<Record<string, Article[]>>({});
  const replaceFeed = useCallback((key: string, articles: Article[]) => setFeeds((current) => ({ ...current, [key]: articles })), []);
  const api = useMemo<NewsSourcesApi>(
    () => ({
      feeds,
      replaceFeed,
    }),
    [feeds, replaceFeed],
  );
  return <NewsSourcesContext.Provider value={api}>{children}</NewsSourcesContext.Provider>;
}

function ThemeToggle() {
  const { setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label="Switch theme"
      className="grid size-11 place-items-center rounded-full text-fg"
      onClick={() => setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark")}
    >
      <Sun className="hidden size-5 dark:block" />
      <Moon className="size-5 dark:hidden" />
    </button>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <NewsSourcesProvider>
        <BookmarkProvider>
          <div className="min-h-screen bg-bg text-fg">
            <a
              href="#content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
            >
              Skip to content
            </a>
            <SiteHeader />
            <main id="content">{children}</main>
            <SiteFooter />
          </div>
        </BookmarkProvider>
      </NewsSourcesProvider>
    </ThemeProvider>
  );
}

function SiteHeader() {
  const location = useRouterState({ select: (state) => state.location });
  const pathname = location.pathname;
  const navigate = useNavigate();
  const { feeds } = useNewsSources();
  const activeNavPath = pathname === "/" ? "/" : pathname.startsWith("/category/") ? pathname : "/";
  const [open, setOpen] = useState(false);
  const note = useBookmarks().note;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40">
      <div className="relative mx-auto flex min-h-14 max-w-page items-center px-4">
        <MorphicNavbar
          className="mx-auto hidden translate-y-2 lg:block"
          activePath={activeNavPath}
          brand={
            <Link to="/" search={{ country: "in" }} className="cx-display text-lg">
              CurrentX
            </Link>
          }
          items={[
            { name: "Home", path: "/", onNavigate: () => void navigate({ to: "/", search: { country: "in" } }) },
            {
              name: "India",
              path: "/category/general",
              onNavigate: () => void navigate({ to: "/category/$slug", params: { slug: "general" }, search: { country: "in" } }),
            },
            {
              name: "World",
              path: "/category/world",
              onNavigate: () => void navigate({ to: "/category/$slug", params: { slug: "world" }, search: { country: "in" } }),
            },
            {
              name: "Technology",
              path: "/category/technology",
              onNavigate: () => void navigate({ to: "/category/$slug", params: { slug: "technology" }, search: { country: "in" } }),
            },
            {
              name: "Business",
              path: "/category/business",
              onNavigate: () => void navigate({ to: "/category/$slug", params: { slug: "business" }, search: { country: "in" } }),
            },
          ]}
          actions={
            <>
              <HeaderSearch className="block" />
              <ThemeToggle />
              <UserButton />
            </>
          }
          megaMenu={(path) => {
            const config = MEGA_MENUS[path];
            if (!config) return null;
            const articles = feeds[config.feedKey] ?? [];
            const country = typeof location.search.country === "string" ? location.search.country : "in";
            const queryHref = (item: string) => `/search?q=${encodeURIComponent(item)}&country=${encodeURIComponent(country)}&page=1`;
            const publisherHref = (publisher: Publisher) => {
              const params = new URLSearchParams({ country, publisher: publisher.key });
              return `${config.route}?${params.toString()}`;
            };
            return (
              <MegaMenu
                label={config.label}
                description={config.description}
                columns={config.columns}
                publishers={publishersFromArticles(articles)}
                featured={articles[0] ?? null}
                publisherHref={publisherHref}
                articleHref={(article) => `/article/${article.id}`}
                itemHref={queryHref}
              />
            );
          }}
        />
        <div className="flex w-full items-center justify-between gap-2 lg:hidden">
          <Link to="/" search={{ country: "in" }} className="cx-display shrink-0 px-1 text-lg">
            CurrentX
          </Link>
          <div className="flex items-center gap-1">
          <Link to="/search" search={{ q: "", country: "in", page: 1 }} aria-label="Search" className="grid size-11 place-items-center xl:hidden">
            <Search className="size-5" />
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="grid size-11 place-items-center xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          </div>
        </div>
      </div>
      {note ? (
        <p className="border-t border-line px-4 py-2 text-center text-sm text-muted" role="status">
          {note}
        </p>
      ) : null}
      {open ? (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-bg xl:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex min-h-14 items-center justify-between px-4">
            <span className="cx-display text-lg">CurrentX</span>
            <button type="button" className="grid size-11 place-items-center" aria-label="Close menu" onClick={() => setOpen(false)}>
              <X className="size-5" />
            </button>
          </div>
          <nav className="px-6 pt-4" aria-label="Mobile">
            <Link to="/" search={{ country: "in" }} className="block border-b border-line py-4 text-3xl cx-display">
              Top Stories
            </Link>
            {CATEGORIES.map((item) => (
              <Link
                key={item.slug}
                to="/category/$slug"
                params={{ slug: item.slug }}
                search={{ country: "in" }}
                className="block border-b border-line py-4 text-3xl cx-display"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/search" search={{ q: "", country: "in", page: 1 }} className="block border-b border-line py-4 text-3xl cx-display">
              Search
            </Link>
            <Link to="/library" search={{ tab: "saved" }} className="block border-b border-line py-4 text-3xl cx-display">
              Library
            </Link>
            <Link to="/settings" className="block border-b border-line py-4 text-3xl cx-display">
              Settings
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function HeaderSearch({ className = "" }: { className?: string }) {
  const [value, setValue] = useState("");
  return (
    <form
      role="search"
      className={className}
      onSubmit={(event) => {
        event.preventDefault();
        const anchor = event.currentTarget.querySelector("a");
        if (anchor instanceof HTMLAnchorElement) anchor.click();
      }}
    >
      <label className="relative block">
        <span className="sr-only">Search news</span>
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Search"
          className="h-9 w-40 rounded-full border border-transparent bg-surface pr-3 pl-9 text-sm text-fg placeholder:text-muted transition-[width,background-color,border-color,box-shadow] duration-300 ease-out focus-visible:w-56 focus-visible:border-line focus-visible:bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/20"
        />
      </label>
      <Link to="/search" search={{ q: value.trim(), country: "in", page: 1 }} className="sr-only">
        Submit search
      </Link>
    </form>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-20 bg-surface text-fg">
      <div className="cx-footer-grid mx-auto max-w-page border-x border-line">
        <div className="cx-footer-cell min-h-64 p-6 sm:p-8 lg:col-span-2">
          <p className="cx-display max-w-xl text-4xl uppercase leading-[0.94] sm:text-5xl lg:text-6xl">
            News that helps you understand what is happening.
          </p>
        </div>
        <div className="cx-footer-cell min-h-64 p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.14em] text-muted">Explore</p>
          <ul className="mt-8 space-y-3 text-sm">
            <li><Link to="/" search={{ country: "in" }} className="hover:text-accent">Top stories</Link></li>
            {CATEGORIES.slice(0, 3).map((item) => (
              <li key={item.slug}><Link to="/category/$slug" params={{ slug: item.slug }} search={{ country: "in" }} className="hover:text-accent">{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="cx-footer-cell min-h-64 p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.14em] text-muted">Library</p>
          <ul className="mt-8 space-y-3 text-sm">
            <li><Link to="/library" search={{ tab: "saved" }} className="hover:text-accent">Saved stories</Link></li>
            <li><Link to="/library" search={{ tab: "history" }} className="hover:text-accent">Reading history</Link></li>
            <li><Link to="/settings" className="hover:text-accent">Settings</Link></li>
          </ul>
        </div>
        <div className="cx-footer-cell min-h-52 p-6 sm:p-8 lg:col-span-2">
          <p className="text-xs uppercase tracking-[0.14em] text-muted">Subscribe</p>
          <p className="mt-8 max-w-sm text-sm leading-6 text-muted">Sign in to save stories and keep your reading history synced.</p>
          <Link to="/login" search={{ mode: "signin" }} className="mt-7 flex h-12 max-w-md items-center justify-between border-b border-line text-sm transition-colors hover:border-accent hover:text-accent">
            <span>Sign in to CurrentX</span>
            <span aria-hidden="true" className="px-3 text-2xl">→</span>
          </Link>
        </div>
        <div className="cx-footer-cell min-h-52 p-6 sm:p-8 lg:col-span-2">
          <p className="text-xs uppercase tracking-[0.14em] text-muted">About</p>
          <p className="mt-8 max-w-2xl text-sm leading-6 text-muted">CurrentX is a quiet reader for publisher-led news. We bring important stories from trusted public feeds into one focused place, with clear summaries that help you decide what deserves a closer read.</p>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">We keep the original newsroom at the center of every story, linking you back to the publisher so you can continue reading the full article at its source.</p>
        </div>
      </div>
      <div className="cx-footer-wordmark mx-auto max-w-page overflow-hidden border-x border-t border-line px-4 py-5 text-center text-[clamp(5rem,19vw,15rem)] font-semibold uppercase leading-[0.72] tracking-[-0.09em] text-fg sm:px-8 sm:py-8">
        CurrentX
      </div>
      <div className="cx-footer-bottom mx-auto flex max-w-page flex-col gap-3 border-x border-t border-line px-4 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} CurrentX. Stories remain with their original publishers.</p>
        <div className="flex gap-5">
          <a href="#content" className="hover:text-fg">Back to top</a>
          <Link to="/settings" className="hover:text-fg">Settings</Link>
        </div>
      </div>
    </footer>
  );
}

export function Status({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="cx-display text-4xl">{title}</h1>
      <p className="cx-pretty mt-3 text-muted">{body}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export function LoadingBlock({ label }: { label: string }) {
  return (
    <div className="mx-auto max-w-page px-4 py-16" role="status">
      <p className="text-sm text-muted">{label}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="animate-pulse">
            <div className="cx-media rounded-tile bg-line" />
            <div className="mt-3 h-4 w-3/4 rounded-full bg-line" />
            <div className="mt-2 h-4 w-1/2 rounded-full bg-line" />
          </div>
        ))}
      </div>
    </div>
  );
}
