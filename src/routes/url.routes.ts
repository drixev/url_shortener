import { Router } from "express";
import {
  createUrlHandler,
  redirectHandler,
} from "../controllers/url.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { createUrlLimiter } from "../middlewares/rate-limiter.middleware";

const router = Router();

router.post("/", createUrlLimiter, authenticate, createUrlHandler);
router.get("/:code", redirectHandler);

export default router;
