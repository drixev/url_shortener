import { NextFunction, Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import { UnauthorizedError } from "../errors/AppError";
import { exportClickCsv, getUrlAnalytics } from "../services/analytics.service";
import { pipeline } from "stream/promises";

export async function getAnalyticsHandler(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.userId) throw new UnauthorizedError();

    const { code } = req.params;
    const analytics = await getUrlAnalytics(code as string, req.userId);

    res.json({
      status: "ok",
      data: analytics,
    });
  } catch (error) {
    next(error);
  }
}

export async function exportAnalyticsHandler(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.userId) throw new UnauthorizedError();

    const { code } = req.params;
    const csvStream = await exportClickCsv(code as string, req.userId);

    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${code}-clicks.csv"}`,
    );

    res.write("ip,userAgent,referrer,createdAt\n");

    await pipeline(csvStream, res);
  } catch (err) {
    next(err);
  }
}
