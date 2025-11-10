// controllers/dashboardKpiController.js
import pool from "../config/db.js";

// Fetch all dashboard KPIs including live online/offline users
export const fetchDashboardKpis = async () => {
  try {
    const kpis = { analytics: {} };

    // ✅ Online / Offline users
    const usersRes = await pool.query(`
      SELECT 
        COUNT(*) FILTER (WHERE status='online') AS online_users,
        COUNT(*) FILTER (WHERE status='offline') AS offline_users
      FROM users
    `);

    const onlineUsers = parseInt(usersRes.rows[0].online_users, 10) || 0;
    const offlineUsers = parseInt(usersRes.rows[0].offline_users, 10) || 0;

    // ✅ Marketing leads
    const leadsRes = await pool.query(`
      SELECT COUNT(*) AS marketing_leads FROM users WHERE role='user'
    `);
    const marketingLeads = parseInt(leadsRes.rows[0].marketing_leads, 10) || 0;

    kpis.analytics = {
      onlineUsers,
      offlineUsers,
      marketingLeads,
      performanceScores: [], // optional: fetch real scores
      salesData: [],
      salesLabels: [],
      eventsData: [],
      eventsLabels: [],
      uptime: "0 Days, 0 hours",
      firstSeen: "--",
      collectedTime: "--",
      memory: "0GB",
    };

    return kpis;
  } catch (err) {
    console.error("❌ Error fetching dashboard KPIs:", err);
    return { analytics: {} };
  }
};

// Handler for REST API
export const getDashboardKpisHandler = async (req, res) => {
  const kpis = await fetchDashboardKpis();
  res.json(kpis);
};
