// controllers/reminderKpiController.js
import db from "../config/db.js";

// Emit latest reminders to all clients
const emitRemindersUpdate = async (req) => {
  try {
    const result = await req.db.query("SELECT * FROM reminders ORDER BY due_date ASC");
    const io = req.io;
    io.emit("reminderUpdate", result.rows);
  } catch (err) {
    console.error("Error emitting reminders:", err);
  }
};
// Get all reminders
export const getReminders = async (req, res) => {
  try {
    const result = await req.db.query("SELECT * FROM reminders ORDER BY due_date ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching reminders:", err);
    res.status(500).json({ error: "Failed to fetch reminders" });
  }
};

// Add Reminder
export const addReminder = async (req, res) => {
  try {
    const { title, due_date, status, type } = req.body;
    if (!title || !due_date) return res.status(400).json({ error: "Title and Due Date are required" });

    const result = await req.db.query(
      "INSERT INTO reminders (title, due_date, status, type) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, due_date, status || "Pending", type || "Report Submission"]
    );

    await emitRemindersUpdate(req); // ⚡ emit live update

    res.status(201).json({ message: "Reminder added successfully", reminder: result.rows[0] });
  } catch (err) {
    console.error("Error adding reminder:", err);
    res.status(500).json({ error: "Failed to add reminder" });
  }
};

// Update Reminder Status
export const updateReminderStatus = async (req, res) => {
  try {
    const { reminder_id } = req.params;
    const { status } = req.body;

    const result = await req.db.query(
      "UPDATE reminders SET status = $1 WHERE id = $2 RETURNING *",
      [status, reminder_id]
    );

    if (result.rows.length === 0) return res.status(404).json({ error: "Reminder not found" });

    await emitRemindersUpdate(req); // ⚡ emit live update

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error updating reminder:", err);
    res.status(500).json({ error: "Failed to update reminder" });
  }
};

// Delete Reminder
export const deleteReminder = async (req, res) => {
  try {
    const { reminder_id } = req.params;

    const result = await req.db.query(
      "DELETE FROM reminders WHERE id = $1 RETURNING *",
      [reminder_id]
    );

    if (result.rows.length === 0) return res.status(404).json({ error: "Reminder not found" });

    await emitRemindersUpdate(req); // ⚡ emit live update

    res.json({ message: "Reminder deleted successfully" });
  } catch (err) {
    console.error("Error deleting reminder:", err);
    res.status(500).json({ error: "Failed to delete reminder" });
  }
};
