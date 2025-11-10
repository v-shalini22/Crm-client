// crm-backend/controllers/companiesKpiController.js
/*import db from "../config/db.js";

export const getCompanies = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM companies ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching companies:", err.message);
    res.status(500).json({ error: "Failed to fetch companies" });
  }
};
*/
// crm-backend/controllers/companiesKpiController.js
import db from "../config/db.js";

// ✅ Fetch real company data safely
export const getCompanies = async (req, res) => {
  try {
    // Fetch company name and ESG score (used as event count for chart)
    const result = await db.query(`
      SELECT 
        id,
        name AS company_name,
        COALESCE(esg_score, 0) AS event_count
      FROM companies
      ORDER BY id ASC
    `);

    res.json(result.rows); // ✅ Send real data to frontend
  } catch (err) {
    console.error("❌ Error fetching companies:", err.message);
    res.status(500).json({ error: "Failed to fetch companies" });
  }
};
