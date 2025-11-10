// controllers/analyticsKpiController.js
/*import pool from "../config/db.js";
import { Router } from "express";

// ✅ Get analytics KPI summary (for cards)
import pool from "../config/db.js";

export const getAnalyticsKpis = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM performance_data ORDER BY id DESC");

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "No performance data found" });
    }

    // Example calculation: replace with your own logic if needed
    const industryAvg = Math.round(result.rows.reduce((sum, r) => sum + r.performance_score, 0) / result.rows.length);
    const yourScore = result.rows[0]?.performance_score || 0;
    const topPerformer = Math.max(...result.rows.map(r => r.performance_score));
    const peersAvg = Math.round(result.rows.reduce((sum, r) => sum + r.performance_score, 0) / result.rows.length);

    res.json({
      industryAvg,
      yourScore,
      topPerformer,
      peersAvg,
      uptime: "15 Days, 6 hours",
      firstSeen: "2025-09-01",
      collectedTime: "2 hours ago",
      memory: "32GB",
      salesOnline: 120,
      salesOffline: 75
    });

  } catch (err) {
    console.error("❌ Error fetching analytics KPIs:", err);
    res.status(500).json({ error: "Failed to fetch analytics KPIs" });
  }
};


// Router setup
const router = Router();
router.get("/", getAnalyticsKpis);

export default router;
*/
// controllers/analyticsKpiController.js
import { Router } from "express";
import pool from "../config/db.js"; // ✅ Keep only this one

// ✅ Get analytics KPI summary (for cards)
export const getAnalyticsKpis = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM performance_data ORDER BY id DESC");

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "No performance data found" });
    }

    // Example calculation: replace with your own logic if needed
    const industryAvg = Math.round(
      result.rows.reduce((sum, r) => sum + r.performance_score, 0) / result.rows.length
    );
    const yourScore = result.rows[0]?.performance_score || 0;
    const topPerformer = Math.max(...result.rows.map((r) => r.performance_score));
    const peersAvg = Math.round(
      result.rows.reduce((sum, r) => sum + r.performance_score, 0) / result.rows.length
    );

    res.json({
      industryAvg,
      yourScore,
      topPerformer,
      peersAvg,
      uptime: "15 Days, 6 hours",
      firstSeen: "2025-09-01",
      collectedTime: "2 hours ago",
      memory: "32GB",
      salesOnline: 120,
      salesOffline: 75,
    });
  } catch (err) {
    console.error("❌ Error fetching analytics KPIs:", err);
    res.status(500).json({ error: "Failed to fetch analytics KPIs" });
  }
};

// ✅ Router setup
const router = Router();
router.get("/", getAnalyticsKpis);

export default router;
