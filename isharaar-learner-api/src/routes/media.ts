import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { Ctx } from '../context.ts';
import { parse } from '../errors.ts';

const DRIVE_ID = /^[A-Za-z0-9_-]{10,100}$/;

const fallbackPlayItem = z
  .object({
    driveId: z.string().regex(DRIVE_ID, 'Invalid Drive file id'),
    count: z.number().int().min(1).max(500).default(1),
  })
  .strict();

const fallbackPlaysBody = z
  .object({
    items: z.array(fallbackPlayItem).min(1).max(100),
  })
  .strict();

export function registerMediaRoutes(app: FastifyInstance, ctx: Ctx): void {
  /**
   * Records aggregate playback counts for un-mirrored videos that fell back to Google Drive.
   * No authentication is required so offline/guest learners contribute; no user or device id is stored.
   */
  app.post('/v1/media/fallback-plays', async (req, reply) => {
    const body = parse(fallbackPlaysBody, req.body);
    const merged = new Map<string, number>();
    let totalCount = 0;
    for (const item of body.items) {
      merged.set(item.driveId, (merged.get(item.driveId) ?? 0) + item.count);
      totalCount += item.count;
    }
    const ids = [...merged.keys()];
    const counts = ids.map(id => merged.get(id)!);

    await ctx.pool.query(
      `insert into fallback_video_plays (drive_id, play_count)
       select drive_id, play_count from unnest($1::text[], $2::bigint[]) as t(drive_id, play_count)
       on conflict (drive_id) do update
         set play_count = fallback_video_plays.play_count + excluded.play_count,
             last_played_at = now()`,
      [ids, counts],
    );
    return reply.send({ recorded: ids.length, totalCount });
  });
}
