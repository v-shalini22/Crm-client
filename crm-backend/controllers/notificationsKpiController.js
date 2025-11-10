import db from "../config/db.js";

export const getNotifications = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM notifications ORDER BY timestamp DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching notifications:", err.message);
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
};
