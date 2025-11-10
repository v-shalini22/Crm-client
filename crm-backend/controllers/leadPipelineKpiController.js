import db from "../config/db.js";

export const getLeads = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM leads ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching leads:", err.message);
    res.status(500).json({ error: "Failed to fetch leads" });
  }
};
