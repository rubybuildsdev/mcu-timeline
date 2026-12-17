DROP TABLE entries;
--> statement-breakpoint
DROP TABLE entry_details;
--> statement-breakpoint
CREATE TABLE progress (
  id INTEGER PRIMARY KEY,
  visited TEXT NOT NULL DEFAULT '[]',
  tour_step INTEGER NOT NULL DEFAULT 0,
  tour_done INTEGER NOT NULL DEFAULT 0,
  quiz_best INTEGER,
  quiz_total INTEGER,
  updated_at INTEGER NOT NULL
);
