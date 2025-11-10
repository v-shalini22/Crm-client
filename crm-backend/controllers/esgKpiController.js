// controllers/esgController.js
import express from "express";
import pool from "../config/db.js"; // your DB config
import multer from "multer";
import fs from "fs";
import Papa from "papaparse";

const router = express.Router();

// Multer setup for file uploads
const upload = multer({ dest: "uploads/" });

// ✅ GET: fetch all ESG data for analytics and dashboard
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM esg_data ORDER BY date DESC");

    const rows = result.rows;

    res.json({
      performance: rows.map(row => ({
        name: row.name,
        score: row.score,
        category: row.category,
        risk: row.risk,
        region: row.region,
        date: row.date
      })),
      trend: rows.map(row => ({
        period: row.date,
        value: row.score
      })),
      risk: rows.reduce((acc, row) => {
        const riskObj = acc.find(r => r.name === row.risk);
        if (riskObj) riskObj.value += 1;
        else acc.push({ name: row.risk, value: 1 });
        return acc;
      }, []),
      kpi: {
        totalCompanies: new Set(rows.map(r => r.name)).size,
        avgEsg: Math.round(rows.reduce((sum, r) => sum + r.score, 0) / (rows.length || 1)),
        highRisk: rows.filter(r => r.risk === "High").length,
        reportsThisMonth: rows.filter(r => new Date(r.date).getMonth() === new Date().getMonth()).length,
        yoyChange: 0, // optional, calculate if you have historical data
        momChange: 0  // optional, calculate if you have historical data
      }
    });
  } catch (err) {
    console.error("Error fetching ESG data:", err);
    res.status(500).json({ error: "Failed to fetch ESG data" });
  }
});

// ✅ POST: upload CSV file and save ESG data
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: "No file uploaded" });

    const fileContent = fs.readFileSync(file.path, "utf8");
    const parsed = Papa.parse(fileContent, { header: true }).data;

    const queryText = `
      INSERT INTO esg_data (name, score, category, risk, region, date)
      VALUES ($1, $2, $3, $4, $5, $6)
      ON CONFLICT (name, date) DO UPDATE
      SET score = EXCLUDED.score,
          risk = EXCLUDED.risk,
          category = EXCLUDED.category,
          region = EXCLUDED.region
    `;

    for (const row of parsed) {
      if (!row.name || !row.score || !row.category || !row.risk || !row.region || !row.date) continue; // skip invalid rows

      await pool.query(queryText, [
        row.name,
        parseFloat(row.score),
        row.category,
        row.risk,
        row.region,
        row.date
      ]);
    }

    fs.unlinkSync(file.path); // remove temp file
    res.json({ message: "✅ ESG file uploaded successfully" });
  } catch (err) {
    console.error("Error uploading ESG file:", err);
    res.status(500).json({ error: "Failed to upload ESG file" });
  }
});

export default router;
