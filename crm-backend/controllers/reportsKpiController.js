import db from "../config/db.js";

export const getReports = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM reports ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching reports:", err.message);
    res.status(500).json({ error: "Failed to fetch reports" });
  }
};
