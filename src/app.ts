import express from "express";
import { errorHandler } from "./middlewares/error-handler.middleware";
import urlRouter from "./routes/url.routes";
import authRouter from './routes/auth.routes';
import analyticsRouter from './routes/analytics.routes';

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
  app.use('/auth', authRouter);
  app.use('/analytics', analyticsRouter)

  app.use(errorHandler);

  return app;
}
