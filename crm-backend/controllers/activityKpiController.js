// controllers/activityKpiController.js
import pool from "../config/db.js";

// ✅ Fetch all activities
export const getActivityKpis = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM activity_kpis ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("❌ Error fetching activity KPIs:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// ✅ Delete activity by ID
export const deleteActivityKpi = async (req, res) => {
  const { id } = req.params;
  console.log("🧩 DELETE request received for ID:", id);
  try {
    const check = await pool.query("SELECT * FROM activity_kpis WHERE id = $1", [id]);
    if (check.rows.length === 0) {
      console.log("❌ No record found to delete");
      return res.status(404).json({ message: "Activity not found" });
    }

    await pool.query("DELETE FROM activity_kpis WHERE id = $1", [id]);
    console.log("✅ Activity deleted successfully:", id);
    res.json({ message: "✅ Activity deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting activity KPI:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
