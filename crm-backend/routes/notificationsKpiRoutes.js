import express from "express";
import { getNotifications } from "../controllers/notificationsKpiController.js";

const router = express.Router();

router.get("/", getNotifications);

export default router;
