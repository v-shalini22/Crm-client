import { Router } from "express";
import { getAnalyticsKpis } from "../controllers/analyticsKpiController.js";

const router = Router();

router.get("/", getAnalyticsKpis);

export default router;
