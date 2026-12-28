import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// One row per lyric phrase the user has marked as learned （已会）.
// phrase_id is namespaced by song: "<songId>:<phraseId>", so progress for
// different songs never collides (see client/src/songs/README.md).
export const lineProgress = sqliteTable("line_progress", {
  phraseId: text("phrase_id").primaryKey(),
  mastered: integer("mastered").notNull().default(0),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});
