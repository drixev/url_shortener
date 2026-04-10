import { Router } from "express";
import { exportAnalyticsHandler, getAnalyticsHandler } from "../controllers/analytics.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.get("/:code", authenticate, getAnalyticsHandler);
router.get('/:code/export', authenticate, exportAnalyticsHandler);

export default router;
