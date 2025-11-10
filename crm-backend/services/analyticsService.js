// services/analyticsService.js

import db from "../config/db.js";

export const fetchFormattedAnalytics = async () => {
  try {
    const result = await db.query(`
      SELECT role,
             COUNT(*) FILTER (WHERE status = 'online') AS online,
             COUNT(*) FILTER (WHERE status = 'offline') AS offline,
             SUM(marketing_leads) AS marketingLeads
      FROM users
      GROUP BY role
    `);

    const analytics = {};

    result.rows.forEach(row => {
      analytics[row.role] = {
        onlineUsers: parseInt(row.online, 10) || 0,
        offlineUsers: parseInt(row.offline, 10) || 0,
        marketingLeads: parseInt(row.marketingleads, 10) || 0
      };
    });

    return analytics;
  } catch (err) {
    console.error("Error fetching analytics:", err);
    return {};
  }
};
