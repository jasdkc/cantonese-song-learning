import { defineAction, z, type ActionsModule } from "@hatch/space-sdk";
import { eq } from "drizzle-orm";
import * as schema from "./schema";

export const Actions = {
  getProgress: defineAction({
    description:
      "Lists the song-namespaced lyric phrase keys (<songId>:<phraseId>) the user has marked as learned, across all songs.",
    request: z.object({}),
    response: z.object({ mastered: z.array(z.string()) }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.lineProgress);
      return {
        mastered: rows.filter((r) => r.mastered === 1).map((r) => r.phraseId),
      };
    },
  }),

  setMastered: defineAction({
    description:
      "Marks one lyric phrase as learned or not learned; phraseId is the song-namespaced key <songId>:<phraseId>.",
    request: z.object({
      phraseId: z.string().min(1).max(64),
      mastered: z.boolean(),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const value = args.mastered ? 1 : 0;
      const existing = await db
        .select()
        .from(schema.lineProgress)
        .where(eq(schema.lineProgress.phraseId, args.phraseId));
      if (existing.length > 0) {
        await db
          .update(schema.lineProgress)
          .set({ mastered: value, updatedAt: new Date() })
          .where(eq(schema.lineProgress.phraseId, args.phraseId));
      } else {
        await db.insert(schema.lineProgress).values({
          phraseId: args.phraseId,
          mastered: value,
        });
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),
} satisfies ActionsModule;
