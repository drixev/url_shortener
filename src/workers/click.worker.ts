import { Worker } from "bullmq";
import { prisma } from "../lib/prisma";
import { logger } from "../lib/logger";
import { getRedis } from "../lib/redis";

export function startClickWorker() {
  const worker = new Worker(
    "clicks",
    async (job) => {
      const { urlId, ip, userAgent, referrer } = job.data;

      await prisma.click.create({
        data: {
          urlId,
          ip,
          userAgent,
          referrer,
        },
      });

      logger.info({ urlId }, "Click registered");
    },
    {
      connection: getRedis(),
    },
  );

  worker.on('failed', (job, err)=>{
    logger.error({jobId: job?.id, err}, 'Click job failed')
  });

  return worker;
}
