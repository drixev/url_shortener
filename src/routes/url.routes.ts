import { Router } from "express";
import { createUrlHandler, redirectHandler } from "../controllers/url.controller";


const router = Router();

router.post('/', createUrlHandler);
router.get('/:code', redirectHandler);

export default router;