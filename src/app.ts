import express from "express";
import { errorHandler } from "./middlewares/errorHandler.middleware";

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get("/health", (req, res) => {
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
    });
  });

  app.use(errorHandler);

  return app;
}
