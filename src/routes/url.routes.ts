import { Router } from "express";
import {
  createUrlHandler,
  redirectHandler,
} from "../controllers/url.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", authenticate, createUrlHandler);
router.get("/:code", redirectHandler);

export default router;
