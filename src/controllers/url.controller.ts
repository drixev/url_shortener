import { NextFunction, Request, Response } from "express";
import { createUrl, getUrlByCode } from "../services/url.service";
import z from "zod";
import { AuthRequest } from "../middlewares/auth.middleware";

const createUrSchema = z.object({
  longUrl: z.url({ message: "URL invalid" }),
});

export async function createUrlHandler(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {

  const userId = req.userId;

  try {
    const { longUrl } = createUrSchema.parse(req.body);
    const url = await createUrl(longUrl, userId);

    res.status(200).json({
      code: url.code,
      longUrl: url.longUrl,
      shortUrl: `${process.env.BASE_URL}/${url.code}`,
      createdAt: url.createdAt,
    });
  } catch (err) {
    next(err);
  }
}

export async function redirectHandler(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { code } = req.params;

    const url = await getUrlByCode(code as string, {
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      referrer: req.headers['referrer']
    });

    res.redirect(301, url.longUrl);
  } catch (err) {
    next(err);
  }
}
