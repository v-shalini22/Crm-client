// routes/dashboardKpiRoutes.js
import express from "express";
import pool from "../config/db.js";

const router = express.Router();

/**
 * GET all KPI data
 */
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT metric_name, metric_value FROM analytics");
    const analytics = {};

    result.rows.forEach(row => {
      const key = row.metric_name.replace(/_([a-z])/g, g => g[1].toUpperCase());
      analytics[key] = row.metric_value;
    });

    res.json({ analytics });
  } catch (err) {
    console.error("❌ Failed to fetch KPIs:", err.message);
    res.status(500).json({ error: "Failed to fetch KPIs" });
  }
});

/**
 * POST/UPDATE a single KPI
 */
router.post("/update", async (req, res) => {
  try {
    const { metric_name, metric_value } = req.body;
    if (!metric_name || metric_value == null) {
      return res.status(400).json({ error: "metric_name and metric_value are required" });
    }

    const result = await pool.query(
      `INSERT INTO analytics (metric_name, metric_value)
       VALUES ($1, $2)
       ON CONFLICT (metric_name) DO UPDATE SET metric_value = EXCLUDED.metric_value
       RETURNING *`,
      [metric_name, metric_value]
    );

    // Broadcast updated KPIs
    const io = req.app.get("io");
    const allKpis = await pool.query("SELECT metric_name, metric_value FROM analytics");
    const analytics = {};
    allKpis.rows.forEach(row => {
      const key = row.metric_name.replace(/_([a-z])/g, g => g[1].toUpperCase());
      analytics[key] = row.metric_value;
    });
    io.emit("statusUpdate", { analytics });

    res.json(result.rows[0]);
  } catch (err) {
    console.error("❌ Failed to update KPI:", err.message);
    res.status(500).json({ error: "Failed to update KPI" });
  }
});

/**
 * POST batch update multiple KPIs
 */
router.post("/batch-update", async (req, res) => {
  try {
    const { kpis } = req.body; // [{ metric_name, metric_value }, ...]

    if (!Array.isArray(kpis) || kpis.length === 0) {
      return res.status(400).json({ error: "kpis array is required" });
    }

    const queries = kpis.map(kpi =>
      pool.query(
        `INSERT INTO analytics (metric_name, metric_value)
         VALUES ($1, $2)
         ON CONFLICT (metric_name) DO UPDATE SET metric_value = EXCLUDED.metric_value`,
        [kpi.metric_name, kpi.metric_value]
      )
    );

    await Promise.all(queries);

    // Broadcast updated KPIs
    const io = req.app.get("io");
    const allKpis = await pool.query("SELECT metric_name, metric_value FROM analytics");
    const analytics = {};
    allKpis.rows.forEach(row => {
      const key = row.metric_name.replace(/_([a-z])/g, g => g[1].toUpperCase());
      analytics[key] = row.metric_value;
    });
    io.emit("statusUpdate", { analytics });

    res.json({ message: "✅ KPIs updated successfully", analytics });
  } catch (err) {
    console.error("❌ Failed to batch update KPIs:", err.message);
    res.status(500).json({ error: "Failed to batch update KPIs" });
  }
});

export default router;
