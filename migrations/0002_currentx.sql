create table if not exists articles (
  id text primary key,
  url text not null unique,
  title text not null,
  description text not null default '',
  image_url text,
  source text not null default '',
  author text,
  published_at timestamptz,
  category text not null default 'world',
  fetched_at timestamptz not null default now()
);

create index if not exists articles_category_idx on articles (category, published_at desc);
create index if not exists articles_published_idx on articles (published_at desc);

create table if not exists bookmarks (
  user_id text not null,
  article_id text not null,
  url text not null,
  title text not null,
  description text not null default '',
  image_url text,
  source text not null default '',
  author text,
  published_at timestamptz,
  category text not null default 'world',
  created_at timestamptz not null default now(),
  primary key (user_id, article_id)
);

create index if not exists bookmarks_user_idx on bookmarks (user_id, created_at desc);

create table if not exists reading_history (
  user_id text not null,
  article_id text not null,
  url text not null,
  title text not null,
  description text not null default '',
  image_url text,
  source text not null default '',
  author text,
  published_at timestamptz,
  category text not null default 'world',
  read_at timestamptz not null default now(),
  primary key (user_id, article_id)
);

create index if not exists reading_history_user_idx on reading_history (user_id, read_at desc);
