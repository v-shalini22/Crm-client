// routes/activityKpiRoutes.js
import express from "express";
import {
  getActivityKpis,
  deleteActivityKpi,
} from "../controllers/activityKpiController.js";

const router = express.Router();

// Fetch all activities
router.get("/", getActivityKpis);

// Delete one activity by ID
router.delete("/:id", deleteActivityKpi);

export default router;
