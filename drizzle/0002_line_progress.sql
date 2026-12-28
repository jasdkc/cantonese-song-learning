DROP TABLE entry_details;
--> statement-breakpoint
DROP TABLE entries;
--> statement-breakpoint
CREATE TABLE line_progress (
  phrase_id TEXT PRIMARY KEY,
  mastered INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL
);
