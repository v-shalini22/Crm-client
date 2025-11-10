// routes/compliancesRoutes.js
import express from "express";
import pool from "../config/db.js";

const router = express.Router();

/**
 * GET all compliances (for calendar view)
 */
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, status, deadline FROM compliances ORDER BY deadline ASC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error("❌ Error fetching compliances:", err.message);
    res.status(500).json({ error: "Failed to fetch compliances" });
  }
});

/**
 * POST add new compliance
 */
router.post("/", async (req, res) => {
  try {
    const { name, status, deadline } = req.body;

    if (!name || !deadline) {
      return res.status(400).json({ error: "Name and Deadline are required" });
    }

    const result = await pool.query(
      `INSERT INTO compliances (name, status, deadline) 
       VALUES ($1, $2, $3) RETURNING *`,
      [name, status || "Pending", deadline]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error adding compliance:", err.message);
    res.status(500).json({ error: "Failed to add compliance" });
  }
});

/**
 * PUT update compliance status or deadline
 */
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status, deadline } = req.body;

    const result = await pool.query(
      `UPDATE compliances 
       SET status = COALESCE($1, status), 
           deadline = COALESCE($2, deadline)
       WHERE id = $3 
       RETURNING *`,
      [status, deadline, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Compliance not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error updating compliance:", err.message);
    res.status(500).json({ error: "Failed to update compliance" });
  }
});

/**
 * DELETE compliance
 */
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(`DELETE FROM compliances WHERE id = $1 RETURNING *`, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Compliance not found" });
    }

    res.json({ message: "✅ Compliance deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting compliance:", err.message);
    res.status(500).json({ error: "Failed to delete compliance" });
  }
});

export default router;
