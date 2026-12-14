import { PgBoss } from 'pg-boss';
import type { Logger } from '../log/logger.ts';
import { summarise } from '../media/qc.ts';
import { processTranscodeJob, TranscodeJobData, type TranscodeDeps } from './transcode.ts';

export const TRANSCODE_QUEUE = 'media-transcode';

export async function startBoss(connectionString: string, logger: Logger): Promise<PgBoss> {
  const boss = new PgBoss({
    connectionString,
    schema: 'pgboss',
    application_name: 'isharaar-pipeline-queue',
  });
  boss.on('error', (error) => logger.error({ err: error }, 'pg-boss error'));
  await boss.start();
  const options = {
    retryLimit: 2,
    retryDelay: 30,
    retryBackoff: true,
    expireInSeconds: 30 * 60,
  };
  if (!(await boss.getQueue(TRANSCODE_QUEUE))) {
    await boss.createQueue(TRANSCODE_QUEUE, options);
  } else {
    await boss.updateQueue(TRANSCODE_QUEUE, options);
  }
  return boss;
}

export async function enqueueTranscode(boss: PgBoss, data: TranscodeJobData): Promise<string> {
  const id = await boss.send(TRANSCODE_QUEUE, TranscodeJobData.parse(data));
  if (!id) throw new Error('transcode job was not queued');
  return id;
}

export async function runTranscodeWorker(boss: PgBoss, deps: TranscodeDeps): Promise<string> {
  return boss.work<TranscodeJobData>(TRANSCODE_QUEUE, async (jobs) => {
    const results = [];
    for (const job of jobs) {
      const parsed = TranscodeJobData.safeParse(job.data);
      if (!parsed.success) {
        results.push({
          outcome: 'rejected',
          qc: summarise([{ level: 'error', check: 'job.data', detail: parsed.error.message }]),
        });
        continue;
      }
      results.push(
        await processTranscodeJob(
          { ...deps, signal: job.signal, logger: deps.logger.child({ jobId: job.id }) },
          parsed.data,
        ),
      );
    }
    return results;
  });
}
