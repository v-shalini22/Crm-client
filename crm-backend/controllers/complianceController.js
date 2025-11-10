import pool from "../config/db.js";

export const getCompliances = async (req, res) => {
  try {
    const result = await req.db.query(
      `SELECT id, name, status, deadline FROM compliances ORDER BY deadline ASC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error("❌ Error fetching compliances:", err.message);
    res.status(500).json({ error: "Failed to fetch compliances" });
  }
};

export const addCompliance = async (req, res) => {
  try {
    const { name, status, deadline } = req.body;
    const result = await req.db.query(
      `INSERT INTO compliances (name, status, deadline) VALUES ($1, $2, $3) RETURNING *`,
      [name, status, deadline]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error adding compliance:", err.message);
    res.status(500).json({ error: "Failed to add compliance" });
  }
};

export const updateCompliance = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, status, deadline } = req.body;
    const result = await req.db.query(
      `UPDATE compliances SET name=$1, status=$2, deadline=$3 WHERE id=$4 RETURNING *`,
      [name, status, deadline, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error updating compliance:", err.message);
    res.status(500).json({ error: "Failed to update compliance" });
  }
};

export const deleteCompliance = async (req, res) => {
  try {
    const { id } = req.params;
    await req.db.query(`DELETE FROM compliances WHERE id=$1`, [id]);
    res.json({ message: "Compliance deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting compliance:", err.message);
    res.status(500).json({ error: "Failed to delete compliance" });
  }
};
