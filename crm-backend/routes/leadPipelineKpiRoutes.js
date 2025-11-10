import express from "express";
import { getLeads } from "../controllers/leadPipelineKpiController.js";

const router = express.Router();

router.get("/", getLeads);

export default router;
