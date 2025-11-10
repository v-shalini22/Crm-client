// routes/reminderKpiRoutes.js
import express from "express";
import {
  getReminders,
  addReminder,
  updateReminderStatus,
  deleteReminder
} from "../controllers/reminderKpiController.js";

const router = express.Router();

router.get("/", getReminders);
router.post("/", addReminder);
router.put("/:reminder_id", updateReminderStatus);
router.delete("/:reminder_id", deleteReminder);

export default router;
