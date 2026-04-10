import { createApp } from "./app";
import { logger } from "./lib/logger";
import { prisma } from "./lib/prisma";
import { closeRedis } from "./lib/redis";
import { startClickWorker } from "./workers/click.worker";

const PORT = parseInt(process.env.PORT ?? "3000", 10);

const app = createApp();
startClickWorker();

const server = app.listen(PORT, () => {
  logger.info(`Server listenning on http://localhost:${PORT}`);
});

async function shutdown(signal: string) {
  logger.info(`[${signal}] Initializing graceful shutdown`);

  server.close(async () => {
    await prisma.$disconnect();
    await closeRedis();
    logger.info("Shutdown completed");
    process.exit(0);
  });

  setTimeout(() => {
    logger.error("Shutdown forced by timeout");
    process.exit(1);
  }, 10_000);
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINIT"));

process.on("uncaughtException", (err) => {
  logger.fatal({ err }, "uncaughtException");
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  logger.fatal({ reason }, "unhandledRejection");
  process.exit(1);
});
