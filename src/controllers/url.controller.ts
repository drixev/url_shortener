import { NextFunction, Request, Response } from "express";
import { createUrl, getUrlByCode } from "../services/url.service";
import z from "zod";

const createUrSchema = z.object({
  longUrl: z.url({ message: "URL invalid" }),
});

export async function createUrlHandler(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { longUrl } = createUrSchema.parse(req.body);
    const url = await createUrl(longUrl, req.body.userId);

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

    const url = await getUrlByCode(code as string);

    res.redirect(301, url.longUrl);
  } catch (err) {
    next(err);
  }
}
