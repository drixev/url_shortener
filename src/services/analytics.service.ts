import { Readable, Transform } from "stream";
import { NotFoundError } from "../errors/AppError";
import { prisma } from "../lib/prisma";

export async function getUrlAnalytics(code: string, userId?: string) {
  const url = await prisma.url.findUnique({
    where: { code },
  });

  if (!url) throw new NotFoundError("URL");
  if (url.userId !== userId) throw new NotFoundError("URL");

  const [total, clicks] = await prisma.$transaction([
    prisma.click.count({
      where: { urlId: url.id },
    }),
    prisma.click.findMany({
      where: { urlId: url.id },
      orderBy: { createdAt: "desc" },
      take: 10,
      select: {
        ip: true,
        userAgent: true,
        referrer: true,
        createdAt: true,
      },
    }),
  ]);

  return {
    code: url.code,
    longUrl: url.longUrl,
    totalClicks: total,
    recentClicks: clicks,
  };
}

export async function exportClickCsv(code: string, userId: string) {
  const url = await prisma.url.findUnique({
    where: { code },
  });

  if (!url) throw new NotFoundError("URL");
  if (url.userId !== userId) throw new NotFoundError("URL");

  const clicks = await prisma.click.findMany({
    where: { urlId: url.id },
    orderBy: { createdAt: "desc" },
    select: {
      ip: true,
      userAgent: true,
      referrer: true,
      createdAt: true,
    },
  });

  const readable = Readable.from(clicks);

  const toCsv = new Transform({
    objectMode: true,
    transform(click, _encoding, callback) {
      const row = `${click.ip ?? ""},${click.userAgent ?? ""},${click.referrer ?? ""},${click.createdAt.toISOString()}\n`;
      callback(null, row);
    },
  });

  return readable.pipe(toCsv);
}
