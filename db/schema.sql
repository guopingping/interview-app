create table if not exists tickets (
  id integer primary key autoincrement,
  title text not null,
  detail text default '',
  priority text not null default 'normal',
  status text not null default 'open',
  assignee text,
  created_at text not null default (datetime('now')),
  updated_at text not null default (datetime('now'))
);

create index if not exists idx_tickets_status on tickets(status);
