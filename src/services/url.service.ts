import { nanoid } from "nanoid";
import { prisma } from "../lib/prisma";
import { NotFoundError } from "../errors/AppError";
import { getRedis } from "../lib/redis";
import { clickQueue } from "../workers/click.queue";

const CACHE_TTL = 60 * 60 * 24; // 24H in seconds

export async function createUrl(longUrl: string, userId?: string) {
  const code = nanoid(7);

  const url = await prisma.url.create({
    data: {
      code,
      longUrl,
      userId,
    },
  });

  return url;
}

export async function getUrlByCode(
  code: string,
  meta?: {
    ip?: string;
    userAgent?: string;
    referrer?: string | string[];
  },
) {
  const redis = getRedis();

  // 1. search in cache
  const cache = await redis.get(`url:${code}`);
  if (cache) {
    const url = JSON.parse(cache);

    await clickQueue.add("click", { urlId: url.id, ...meta });

    return url;
  }

  // 2. if it doesnt exists, search in the DB
  const url = await prisma.url.findUnique({
    where: { code },
  });

  if (!url) throw new NotFoundError("URL");

  // 3. save in cache
  await redis.set(`url:${code}`, JSON.stringify(url), "EX", CACHE_TTL);

  await clickQueue.add("click", { urlId: url.id, ...meta });

  return url;
}
