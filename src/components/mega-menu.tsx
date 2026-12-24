import type { Article, Publisher } from "@/lib/news/types";

export type MegaMenuColumn = {
  title: string;
  items: string[];
};

export type MegaMenuProps = {
  label: string;
  description: string;
  columns: MegaMenuColumn[];
  publishers: Publisher[];
  featured: Article | null;
  publisherHref: (publisher: Publisher) => string;
  articleHref: (article: Article) => string;
  itemHref: (item: string) => string;
};

export function MegaMenu({ label, description, columns, publishers, featured, publisherHref, articleHref, itemHref }: MegaMenuProps) {
  return (
    <div className="cx-card-shadow grid gap-5 rounded-[1.5rem] border border-line bg-bg p-5 text-fg sm:grid-cols-[1fr_1fr_18rem] sm:p-6">
      <div className="grid gap-5 sm:col-span-2 sm:grid-cols-2">
        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{column.title}</p>
            <ul className="mt-3 space-y-2">
              {column.items.map((item) => (
                <li key={item}>
                  <a href={itemHref(item)} className="group block rounded-xl px-2 py-1.5 transition-colors hover:bg-surface">
                    <span className="block text-sm font-medium text-fg">{item}</span>
                    <span className="mt-0.5 block text-xs text-muted">Explore {item.toLowerCase()}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="sm:col-span-2 border-t border-line pt-4">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">Publishers in {label.toLowerCase()}</p>
          {publishers.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {publishers.map((publisher) => (
                <a
                  key={publisher.key}
                  href={publisherHref(publisher)}
                  className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-fg transition-colors hover:border-fg hover:bg-bg"
                  title={[publisher.url, publisher.country].filter(Boolean).join(" · ") || publisher.name}
                >
                  {publisher.name}
                </a>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted">Publishers will appear after this feed loads.</p>
          )}
        </div>
      </div>
      <div className="cx-card-shadow overflow-hidden rounded-2xl border border-line bg-surface">
        {featured ? (
          <a href={articleHref(featured)} className="group block h-full">
            {featured.imageUrl ? (
              <img src={featured.imageUrl} alt="" className="block aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            ) : (
              <div className="aspect-[16/9] bg-line" />
            )}
            <div className="p-4">
              <p className="text-xs text-muted">{featured.source || "Publisher"}</p>
              <h3 className="mt-2 line-clamp-3 text-base font-semibold leading-snug text-fg">{featured.title}</h3>
              <span className="mt-5 inline-flex text-sm font-medium text-fg">Read story <span className="ml-2" aria-hidden="true">→</span></span>
            </div>
          </a>
        ) : (
          <div className="flex min-h-56 items-center p-5 text-sm text-muted">No featured story is available for this feed yet.</div>
        )}
      </div>
      <p className="sr-only">{description}</p>
    </div>
  );
}
