create table if not exists articles (
  id serial primary key,
  title text not null default '',
  slug text not null unique,
  summary text default '',
  body text default '',
  image_url text default '',
  category text not null default 'nasional',
  status text not null default 'draft',
  featured boolean not null default false,
  published_at timestamptz not null default now()
);
-- Rumi columns (selamat dijalankan berulang kali; title/summary/body = Jawi)
alter table articles add column if not exists title_rumi text default '';
alter table articles add column if not exists summary_rumi text default '';
alter table articles add column if not exists body_rumi text default '';
alter table articles alter column title set default '';
create index if not exists articles_pub on articles (status, published_at desc);
create table if not exists images (
  id serial primary key,
  mime text not null,
  data bytea not null,
  created_at timestamptz not null default now()
);
