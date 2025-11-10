import express from "express";
import { getReports } from "../controllers/reportsKpiController.js";

const router = express.Router();

router.get("/", getReports);

export default router;
