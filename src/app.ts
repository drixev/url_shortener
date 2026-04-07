import express from "express";
import { errorHandler } from "./middlewares/errorHandler.middleware";
import urlRouter from "./routes/url.routes";

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get("/health", (req, res) => {
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/urls', urlRouter);
  app.use('/', urlRouter)

  app.use(errorHandler);

  return app;
}
