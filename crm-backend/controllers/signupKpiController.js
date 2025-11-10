import db from "../config/db.js";

export const getSignups = async (req, res) => {
  try {
    const result = await db.query("SELECT username, created_at FROM users ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching signups:", err.message);
    res.status(500).json({ error: "Failed to fetch signups" });
  }
};
