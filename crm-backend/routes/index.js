/*import express from "express";
import pool from "../db.js";
import { io } from "../server.js";

/* Duplicate declaration removed. Use the first declaration of router only. */

/* ------------------- Companies ------------------- 
router.get("/companies", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM companies ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/companies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM companies WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Company not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/companies", async (req, res) => {
  try {
    const { name, industry, contact, esg_score } = req.body;
    const result = await pool.query(
      "INSERT INTO companies (name, industry, contact, esg_score) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, industry, contact, esg_score]
    );
    io.emit("companiesUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Contacts ------------------- 
router.get("/contacts", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM contacts ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/contacts", async (req, res) => {
  try {
    const { name, email, company, designation, linkedin } = req.body;
    const result = await pool.query(
      "INSERT INTO contacts (name, email, company, designation, linkedin) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [name, email, company, designation, linkedin]
    );
    io.emit("contactsUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Leads ------------------- 
router.get("/leads", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM leads ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/leads", async (req, res) => {
  try {
    const { name, company, status, owner } = req.body;
    const result = await pool.query(
      "INSERT INTO leads (name, company, status, owner) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, company, status, owner]
    );
    io.emit("leadsUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Other Placeholder Routes ------------------- 
// These don’t exist yet, but since your frontend has pages like
// Analytics, Compliances, Reports, Reminders, etc., you may want
// matching API endpoints. For now, they just return dummy responses.

router.get("/analytics", (req, res) => res.json({ message: "Analytics API placeholder" }));
router.get("/compliances", (req, res) => res.json({ message: "Compliances API placeholder" }));
router.get("/notifications", (req, res) => res.json({ message: "Notifications API placeholder" }));
router.get("/reminders", (req, res) => res.json({ message: "Reminders API placeholder" }));
router.get("/reports", (req, res) => res.json({ message: "Reports API placeholder" }));
router.get("/activity-tracker", (req, res) => res.json({ message: "Activity Tracker API placeholder" }));

export default router;
*/
// crm-backend/routes/index.js
// crm-backend/routes/index.js
/*import express from "express";
import pool from "../db.js";
import { io } from "../server.js";

const router = express.Router();

/* ------------------- Companies ------------------- 
router.get("/companies", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM companies ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/companies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM companies WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Company not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/companies", async (req, res) => {
  try {
    const { name, industry, contact, esg_score } = req.body;
    const result = await pool.query(
      "INSERT INTO companies (name, industry, contact, esg_score) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, industry, contact, esg_score]
    );
    io.emit("companiesUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Contacts ------------------- 
/* ------------------- Contacts ------------------- 
router.get("/contacts", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM contacts ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/contacts", async (req, res) => {
  try {
    const { name, email, company, designation, linkedin } = req.body;
    const result = await pool.query(
      "INSERT INTO contacts (name, email, company, designation, linkedin) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [name, email, company, designation, linkedin]
    );
    io.emit("contactsUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update contact
router.put("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, company, designation, linkedin } = req.body;

    const result = await pool.query(
      "UPDATE contacts SET name=$1, email=$2, company=$3, designation=$4, linkedin=$5 WHERE id=$6 RETURNING *",
      [name, email, company, designation, linkedin, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Contact not found" });
    }

    io.emit("contactsUpdated", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete contact
router.delete("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM contacts WHERE id=$1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Contact not found" });
    }

    io.emit("contactsUpdated", { id, deleted: true });
    res.json({ message: "Contact deleted", contact: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* ------------------- Leads ------------------- 
router.get("/leads", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM leads ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/leads", async (req, res) => {
  try {
    const { name, company, status, owner } = req.body;
    const result = await pool.query(
      "INSERT INTO leads (name, company, status, owner) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, company, status, owner]
    );
    io.emit("leadsUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Dashboard & Analytics APIs ------------------- 
// Summary (example data — adjust with real SQL if needed)
router.get("/summary", async (req, res) => {
  try {
    const companies = await pool.query("SELECT COUNT(*) FROM companies");
    const contacts = await pool.query("SELECT COUNT(*) FROM contacts");
    const leads = await pool.query("SELECT COUNT(*) FROM leads");

    res.json({
      totalCompanies: companies.rows[0].count,
      totalContacts: contacts.rows[0].count,
      totalLeads: leads.rows[0].count,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Recent Leads (latest 5)
router.get("/recent-leads", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM leads ORDER BY id DESC LIMIT 5");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ESG Breakdown (dummy data for now)
router.get("/esg-breakdown", (req, res) => {
  res.json({
    environment: 40,
    social: 35,
    governance: 25,
  });
});

/* ------------------- Placeholders for other pages ------------------- 
router.get("/analytics", (req, res) => res.json({ message: "Analytics API placeholder" }));
router.get("/compliances", (req, res) => res.json({ message: "Compliances API placeholder" }));
router.get("/notifications", (req, res) => res.json({ message: "Notifications API placeholder" }));
router.get("/reminders", (req, res) => res.json({ message: "Reminders API placeholder" }));
router.get("/reports", (req, res) => res.json({ message: "Reports API placeholder" }));
router.get("/activity-tracker", (req, res) => res.json({ message: "Activity Tracker API placeholder" }));

export default router;*/
/*import express from "express";
import pool from "../db.js";
import { io } from "../server.js";

const router = express.Router();

/* ------------------- Companies ------------------- 
router.get("/companies", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM companies ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/companies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM companies WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Company not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/companies", async (req, res) => {
  try {
    const { name, industry, contact, esg_score } = req.body;
    const result = await pool.query(
      "INSERT INTO companies (name, industry, contact, esg_score) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, industry, contact, esg_score]
    );
    io.emit("companiesUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Contacts ------------------- 
router.get("/contacts", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM contacts ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/contacts", async (req, res) => {
  try {
    const { name, email, company, designation, linkedin } = req.body;
    const result = await pool.query(
      "INSERT INTO contacts (name, email, company, designation, linkedin) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [name, email, company, designation, linkedin]
    );
    io.emit("contactsUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, company, designation, linkedin } = req.body;
    const result = await pool.query(
      "UPDATE contacts SET name=$1, email=$2, company=$3, designation=$4, linkedin=$5 WHERE id=$6 RETURNING *",
      [name, email, company, designation, linkedin, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Contact not found" });
    io.emit("contactsUpdated", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("DELETE FROM contacts WHERE id=$1 RETURNING *", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Contact not found" });
    io.emit("contactsUpdated", { id, deleted: true });
    res.json({ message: "Contact deleted", contact: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Leads ------------------- 
router.get("/leads", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM leads ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/leads", async (req, res) => {
  try {
    const { name, company, status, owner } = req.body;
    const result = await pool.query(
      "INSERT INTO leads (name, company, status, owner) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, company, status, owner]
    );
    io.emit("leadsUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Dashboard ------------------- 
router.get("/summary", async (req, res) => {
  try {
    const companies = await pool.query("SELECT COUNT(*) FROM companies");
    const contacts = await pool.query("SELECT COUNT(*) FROM contacts");
    const leads = await pool.query("SELECT COUNT(*) FROM leads");
    res.json({
      totalCompanies: companies.rows[0].count,
      totalContacts: contacts.rows[0].count,
      totalLeads: leads.rows[0].count,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/recent-leads", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM leads ORDER BY id DESC LIMIT 5");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/esg-breakdown", (req, res) => {
  res.json({ environment: 40, social: 35, governance: 25 });
});

/* ------------------- Extra Pages ------------------- 
// ✅ Activity
router.get("/activity", (req, res) => res.json({ message: "Activity API placeholder" }));

// ✅ Activity Tracker
router.get("/activity-tracker", (req, res) => res.json({ message: "Activity Tracker API placeholder" }));

// ✅ Reminders
router.get("/reminders", (req, res) => res.json({ message: "Reminders API placeholder" }));

// ✅ Reports
router.get("/reports", (req, res) => res.json({ message: "Reports API placeholder" }));

// ✅ Compliances
router.get("/compliances", (req, res) => res.json({ message: "Compliances API placeholder" }));

// ✅ Notifications
router.get("/notifications", (req, res) => res.json({ message: "Notifications API placeholder" }));

// ✅ Login (for now just a placeholder)
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  res.json({ message: "Login API placeholder", email, password });
});

// ✅ Signup (for now just a placeholder)
router.post("/signup", (req, res) => {
  const { name, email, password } = req.body;
  res.json({ message: "Signup API placeholder", name, email });
});

export default router;
*/
/*import express from "express";
import db from "../config/db.js";   // ✅ correct
import { io } from "../server.js";

const router = express.Router();*/

/* ------------------- Companies ------------------- */
/*router.get("/companies", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM companies ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/companies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query("SELECT * FROM companies WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Company not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/companies", async (req, res) => {
  try {
    const { name, industry, contact, esg_score } = req.body;
    const result = await db.query(
      "INSERT INTO companies (name, industry, contact, esg_score) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, industry, contact, esg_score]
    );
    io.emit("companiesUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});*/
/* ------------------- Companies ------------------- */
/*router.get("/companies", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM companies ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/companies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query("SELECT * FROM companies WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Company not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/companies", async (req, res) => {
  try {
    const { name, industry, contact, esg_score } = req.body;
    const result = await db.query(
      "INSERT INTO companies (name, industry, contact, esg_score) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, industry, contact, esg_score]
    );
    io.emit("companiesUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ✅ New Search Route 
router.get("/companies/search", async (req, res) => {
  try {
    const { q } = req.query;
    const result = await db.query(
      "SELECT * FROM companies WHERE name ILIKE $1 OR industry ILIKE $1 OR contact ILIKE $1",
      [`%${q}%`]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* ------------------- Contacts ------------------- 
router.get("/contacts", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM contacts ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/contacts", async (req, res) => {
  try {
    const { name, email, company, designation, linkedin } = req.body;
    const result = await db.query(
      "INSERT INTO contacts (name, email, company, designation, linkedin) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [name, email, company, designation, linkedin]
    );
    io.emit("contactsUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, company, designation, linkedin } = req.body;
    const result = await db.query(
      "UPDATE contacts SET name=$1, email=$2, company=$3, designation=$4, linkedin=$5 WHERE id=$6 RETURNING *",
      [name, email, company, designation, linkedin, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Contact not found" });
    io.emit("contactsUpdated", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query("DELETE FROM contacts WHERE id=$1 RETURNING *", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Contact not found" });
    io.emit("contactsUpdated", { id, deleted: true });
    res.json({ message: "Contact deleted", contact: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Leads ------------------- 
router.get("/leads", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM leads ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/leads", async (req, res) => {
  try {
    const { name, company, status, owner } = req.body;
    const result = await db.query(
      "INSERT INTO leads (name, company, status, owner) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, company, status, owner]
    );
    io.emit("leadsUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Activities ------------------- 
router.get("/activities", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM activities ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/activities", async (req, res) => {
  try {
    const { type, title, notes, outcome } = req.body;
    const result = await db.query(
      "INSERT INTO activities (type, title, notes, outcome) VALUES ($1, $2, $3, $4) RETURNING *",
      [type, title, notes, outcome]
    );
    io.emit("activitiesUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Dashboard ------------------- 
router.get("/summary", async (req, res) => {
  try {
    const companies = await db.query("SELECT COUNT(*) FROM companies");
    const contacts = await db.query("SELECT COUNT(*) FROM contacts");
    const leads = await db.query("SELECT COUNT(*) FROM leads");
    const activities = await db.query("SELECT COUNT(*) FROM activities");
    res.json({
      totalCompanies: companies.rows[0].count,
      totalContacts: contacts.rows[0].count,
      totalLeads: leads.rows[0].count,
      totalActivities: activities.rows[0].count
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/recent-leads", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM leads ORDER BY id DESC LIMIT 5");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/esg-breakdown", (req, res) => {
  res.json({ environment: 40, social: 35, governance: 25 });
});

/* ------------------- Reminders ------------------- 
router.post("/reminders", async (req, res) => {
  try {
    const { title, dueDate } = req.body;
    const result = await db.query(
      "INSERT INTO reminders (title, due_date) VALUES ($1, $2) RETURNING *",
      [title, dueDate]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error inserting reminder:", err);
    res.status(500).json({ error: err.message });
  }
});

router.get("/reminders", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM reminders ORDER BY due_date ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("❌ Error fetching reminders:", err);
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Compliances ------------------- 
router.get("/compliances", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM compliances ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Notifications ------------------- 
router.post("/", async (req, res) => {
  const { message, user_id } = req.body;
  try {
    const result = await db.query(
      "INSERT INTO notifications (message, user_id) VALUES ($1, $2) RETURNING *",
      [message, user_id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to add notification" });
  }
});
/*--------------REPORTS------------------- 
router.post("/reports", upload.single("file"), async (req, res) => {
  try {
    const { company_id, company_name, year, standard } = req.body;
    const filePath = req.file.path;

    const result = await db.query(
      "INSERT INTO reports (company_id, company_name, year, standard, file_path) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [company_id, company_name, year, standard, filePath]
    );

    io.emit("reportsUpdated", result.rows[0]); // 🔔 realtime update
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error uploading report:", err);
    res.status(500).json({ error: err.message });
  }
});

// Fetch all reports
router.get("/reports", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM reports ORDER BY submitted_on DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fetch single report by ID
router.get("/reports/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query("SELECT * FROM reports WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Report not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
/* ------------------- Auth (Login & Signup) ------------------- 
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await db.query("SELECT * FROM users WHERE email=$1 AND password=$2", [email, password]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    res.json({ message: "Login successful", user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const result = await db.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
      [name, email, password]
    );
    res.status(201).json({ message: "Signup successful", user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;*/
/*import express from "express";
import db from "../config/db.js";   // ✅ correct
import { io } from "../server.js";
import multer from "multer";   // ✅ add multer

const router = express.Router();

/* ------------------- Multer Setup ------------------- 
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");  // save in uploads/ folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname); // unique name
  },
});
const upload = multer({ storage });   // ✅ now upload is defined

/* ------------------- Companies ------------------- 
router.get("/companies", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM companies ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/companies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query("SELECT * FROM companies WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Company not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/companies", async (req, res) => {
  try {
    const { name, industry, contact, esg_score } = req.body;
    const result = await db.query(
      "INSERT INTO companies (name, industry, contact, esg_score) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, industry, contact, esg_score]
    );
    io.emit("companiesUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ✅ New Search Route 
router.get("/companies/search", async (req, res) => {
  try {
    const { q } = req.query;
    const result = await db.query(
      "SELECT * FROM companies WHERE name ILIKE $1 OR industry ILIKE $1 OR contact ILIKE $1",
      [`%${q}%`]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Contacts ------------------- 
router.get("/contacts", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM contacts ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/contacts", async (req, res) => {
  try {
    const { name, email, company, designation, linkedin } = req.body;
    const result = await db.query(
      "INSERT INTO contacts (name, email, company, designation, linkedin) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [name, email, company, designation, linkedin]
    );
    io.emit("contactsUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, company, designation, linkedin } = req.body;
    const result = await db.query(
      "UPDATE contacts SET name=$1, email=$2, company=$3, designation=$4, linkedin=$5 WHERE id=$6 RETURNING *",
      [name, email, company, designation, linkedin, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Contact not found" });
    io.emit("contactsUpdated", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query("DELETE FROM contacts WHERE id=$1 RETURNING *", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Contact not found" });
    io.emit("contactsUpdated", { id, deleted: true });
    res.json({ message: "Contact deleted", contact: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Leads ------------------- 
router.get("/leads", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM leads ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/leads", async (req, res) => {
  try {
    const { name, company, status, owner } = req.body;
    const result = await db.query(
      "INSERT INTO leads (name, company, status, owner) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, company, status, owner]
    );
    io.emit("leadsUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Activities ------------------- 
/* ------------------- Activities ------------------- 
router.get("/activities", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT id, type, title, notes, outcome, created_at FROM activities ORDER BY created_at DESC"
    );
    res.json(result.rows);
  } catch (err) {
    console.error("❌ Error fetching activities:", err);
    res.status(500).json({ error: err.message });
  }
});

router.post("/activities", async (req, res) => {
  try {
    const { type, title, notes, outcome } = req.body;
    if (!type || !title) {
      return res.status(400).json({ error: "Type and title are required" });
    }

    const result = await db.query(
      "INSERT INTO activities (type, title, notes, outcome) VALUES ($1, $2, $3, $4) RETURNING *",
      [type, title, notes, outcome]
    );

    io.emit("activitiesUpdated", result.rows[0]); // 🔔 realtime update
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error inserting activity:", err);
    res.status(500).json({ error: err.message });
  }
});


/* ------------------- Dashboard ------------------- 
router.get("/summary", async (req, res) => {
  try {
    const companies = await db.query("SELECT COUNT(*) FROM companies");
    const contacts = await db.query("SELECT COUNT(*) FROM contacts");
    const leads = await db.query("SELECT COUNT(*) FROM leads");
    const activities = await db.query("SELECT COUNT(*) FROM activities");
    res.json({
      totalCompanies: companies.rows[0].count,
      totalContacts: contacts.rows[0].count,
      totalLeads: leads.rows[0].count,
      totalActivities: activities.rows[0].count
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/recent-leads", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM leads ORDER BY id DESC LIMIT 5");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/esg-breakdown", (req, res) => {
  res.json({ environment: 40, social: 35, governance: 25 });
});

/* ------------------- Reminders ------------------- */
/*router.post("/reminders", async (req, res) => {
    try {
      const { title, dueDate } = req.body;
      if (!title || !dueDate) {
        return res.status(400).json({ error: "Title and dueDate are required" });
      }

      const result = await db.query(
        "INSERT INTO reminders (title, due_date) VALUES ($1, $2) RETURNING *",
        [title, dueDate]
      );

      io.emit("remindersUpdated", result.rows[0]); // 🔔 realtime update
      res.status(201).json(result.rows[0]);
    } catch (err) {
      console.error("❌ Error inserting reminder:", err);
      res.status(500).json({ error: err.message });
    }
  });

  // 📋 Get all reminders
  router.get("/reminders", async (req, res) => {
    try {
      const result = await db.query(
        "SELECT id, title, due_date FROM reminders ORDER BY due_date ASC"
      );
      res.json(result.rows);
    } catch (err) {
      console.error("❌ Error fetching reminders:", err);
      res.status(500).json({ error: err.message });
    }
  });
  // get all reminders
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM reminders ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

  // update reminder
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, date } = req.body;

  try {
    const result = await pool.query(
      "UPDATE reminders SET title = $1, date = $2 WHERE id = $3 RETURNING *",
      [title, date, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Reminder not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// Delete reminder
router.delete("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM reminders WHERE id = $1 RETURNING *",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).send("Reminder not found");
    }

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

/* ------------------- Compliances ------------------- 
router.get("/compliances", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM compliances ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Notifications ------------------- 
router.post("/", async (req, res) => {
  const { message, user_id } = req.body;
  try {
    const result = await db.query(
      "INSERT INTO notifications (message, user_id) VALUES ($1, $2) RETURNING *",
      [message, user_id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to add notification" });
  }
});

/*--------------REPORTS------------------- 
router.post("/reports", upload.single("file"), async (req, res) => {
  try {
    const { company_id, company_name, year, standard } = req.body;
    const filePath = req.file.path;

    const result = await db.query(
      "INSERT INTO reports (company_id, company_name, year, standard, file_path) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [company_id, company_name, year, standard, filePath]
    );

    io.emit("reportsUpdated", result.rows[0]); // 🔔 realtime update
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error uploading report:", err);
    res.status(500).json({ error: err.message });
  }
});

// Fetch all reports
router.get("/reports", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM reports ORDER BY submitted_on DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fetch single report by ID
router.get("/reports/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query("SELECT * FROM reports WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Report not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Auth (Login & Signup) ------------------- 
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await db.query("SELECT * FROM users WHERE email=$1 AND password=$2", [email, password]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    res.json({ message: "Login successful", user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const result = await db.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
      [name, email, password]
    );
    res.status(201).json({ message: "Signup successful", user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;*/

/*import express from "express";
import pool from "../config/db.js";
import { io } from "../server.js";

const router = express.Router();

/* ------------------- Companies ------------------- 
// Get all
router.get("/companies", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM companies ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get by ID
router.get("/companies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM companies WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Company not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create
router.post("/companies", async (req, res) => {
  try {
    const { name, industry, contact, esg_score } = req.body;
    const result = await pool.query(
      "INSERT INTO companies (name, industry, contact, esg_score) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, industry, contact, esg_score]
    );
    io.emit("companiesUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update
router.put("/companies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, industry, contact, esg_score } = req.body;
    const result = await pool.query(
      "UPDATE companies SET name=$1, industry=$2, contact=$3, esg_score=$4 WHERE id=$5 RETURNING *",
      [name, industry, contact, esg_score, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Company not found" });
    io.emit("companiesUpdated", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete
router.delete("/companies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("DELETE FROM companies WHERE id=$1 RETURNING *", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Company not found" });
    io.emit("companiesUpdated", { id, deleted: true });
    res.json({ message: "Company deleted", company: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Contacts ------------------- 
// GET all contacts
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM contacts");
    res.json(result.rows);
  } catch (err) {
    console.error("❌ DB Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST new contact
// contactsRoutes.js
router.post("/", async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const result = await pool.query(
      "INSERT INTO contacts (name, email, phone) VALUES ($1, $2, $3) RETURNING *",
      [name, email, phone]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error inserting contact:", err.message);
    res.status(500).json({ error: err.message });
  }
});


// Update contact
router.put("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, company, designation, linkedin } = req.body;
    const result = await pool.query(
      "UPDATE contacts SET name=$1, email=$2, company=$3, designation=$4, linkedin=$5 WHERE id=$6 RETURNING *",
      [name, email, company, designation, linkedin, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Contact not found" });
    io.emit("contactsUpdated", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error in PUT /contacts:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// Delete contact
router.delete("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("DELETE FROM contacts WHERE id=$1 RETURNING *", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Contact not found" });
    io.emit("contactsUpdated", { id, deleted: true });
    res.json({ message: "Contact deleted", contact: result.rows[0] });
  } catch (err) {
    console.error("Error in DELETE /contacts:", err.message);
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Leads ------------------- 
// Example in Express
app.get("/api/leads", (req, res) => {
  try {
    const leads = []; // Replace with real data
    res.json(leads);
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
});



// POST new lead
router.post("/leads", async (req, res) => {
  try {
    const { name, company, status, owner } = req.body;
    const result = await req.pool.query(
      "INSERT INTO leads (name, company, status, owner) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, company, status, owner]
    );
    req.io.emit("leadsUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// PUT update lead status
router.put("/leads/:id/status", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const result = await req.pool.query(
      "UPDATE leads SET status=$1 WHERE id=$2 RETURNING *",
      [status, id]
    );
    req.io.emit("leadsUpdated", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Activities ------------------- */
/*router.get("/activities", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM activities ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/activities", async (req, res) => {
  try {
    const { type, title, notes, outcome } = req.body;
    const result = await pool.query(
      "INSERT INTO activities (type, title, notes, outcome) VALUES ($1, $2, $3, $4) RETURNING *",
      [type, title, notes, outcome]
    );
    io.emit("activitiesUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// activities
router.get("/activities", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM activities ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/activities", async (req, res) => {
  const { title, description, due_date } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO activities (title, description, due_date) VALUES ($1, $2, $3) RETURNING *",
      [title, description, due_date]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// reminders
/*router.get("/reminders", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM reminders ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// backend/routes/reminderRoutes.js
// backend/routes/reminderRoutes.js
router.post("/", async (req, res) => {
  try {
    const { title, due_date, status, type } = req.body;

    console.log("📥 Incoming payload:", req.body);

    const query = `
      INSERT INTO reminders (title, due_date, status, type)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const values = [title, due_date, status, type || "Other"];

    const result = await pool.query(query, values);

    res.json(result.rows[0]);
  } catch (err) {
    console.error("❌ Error inserting reminder:", err.message);
    res.status(500).json({ error: "Failed to add reminder" });
  }
});
// DELETE /api/reminders/:id
// DELETE /api/reminders/:id
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await req.pool.query(
      "DELETE FROM reminders WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Reminder not found" });
    }

    res.json({ message: "Reminder deleted", reminder: result.rows[0] });
  } catch (error) {
    console.error("❌ DB Delete Error:", error.message);
    res.status(500).json({ error: "Database error", details: error.message });
  }
});


// POST a new reminder
router.post("/", async (req, res) => {
  try {
    const { title, due_date, status, type } = req.body;
    if (!title || !due_date) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const result = await req.pool.query(
      "INSERT INTO reminders (title, due_date, status, type) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, due_date, status, type]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE a reminder by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await req.pool.query("DELETE FROM reminders WHERE id = $1 RETURNING *", [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: "Reminder not found" });
    res.json({ message: "Reminder deleted", reminder: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE a reminder by ID (e.g., status)
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const result = await req.pool.query(
      "UPDATE reminders SET status = $1 WHERE id = $2 RETURNING *",
      [status, id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: "Reminder not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/* ------------------- Dashboard ------------------- 
router.get("/summary", async (req, res) => {
  try {
    const companies = await pool.query("SELECT COUNT(*) FROM companies");
    const contacts = await pool.query("SELECT COUNT(*) FROM contacts");
    const leads = await pool.query("SELECT COUNT(*) FROM leads");
    const activities = await pool.query("SELECT COUNT(*) FROM activities");
    res.json({
      totalCompanies: companies.rows[0].count,
      totalContacts: contacts.rows[0].count,
      totalLeads: leads.rows[0].count,
      totalActivities: activities.rows[0].count
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/recent-leads", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM leads ORDER BY id DESC LIMIT 5");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/esg-breakdown", (req, res) => {
  res.json({ environment: 40, social: 35, governance: 25 });
});

/* ------------------- Reminders ------------------- */
// Create reminder
/*router.post("/reminders", async (req, res) => {
  try {
    const { title, dueDate, status } = req.body;
    const result = await pool.query(
      "INSERT INTO reminders (title, due_date, status) VALUES ($1, $2, $3) RETURNING *",
      [title, dueDate, status || "pending"]
    );
    io.emit("remindersUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all reminders
router.get("/reminders", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM reminders ORDER BY due_date ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update reminder
router.put("/reminders/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, dueDate, status } = req.body;

    const result = await pool.query(
      `UPDATE reminders 
       SET 
         title = COALESCE($1, title), 
         due_date = COALESCE($2, due_date), 
         status = COALESCE($3, status)
       WHERE id = $4
       RETURNING *`,
      [title || null, dueDate || null, status || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Reminder not found" });
    }

    io.emit("remindersUpdated", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete reminder
router.delete("/reminders/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("DELETE FROM reminders WHERE id=$1 RETURNING *", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Reminder not found" });
    }
    io.emit("remindersUpdated", { id, deleted: true });
    res.json({ message: "Reminder deleted", reminder: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
*/
/*router.get("/reminders", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM reminders ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching reminders:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});*/
/* ------------------- Reminders ------------------- */

// Create reminder
/*router.post("/reminders", async (req, res) => {
  try {
    console.log("📥 Incoming request body:", req.body);
    const { title, due_date, status } = req.body;

    const result = await pool.query(
      "INSERT INTO reminders (title, due_date, status) VALUES ($1, $2, $3) RETURNING *",
      [title, due_date, status || "pending"]
    );

    io.emit("remindersUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("❌ Backend error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Get all reminders
router.get("/reminders", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM reminders ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching reminders:", err);
    res.status(500).json({ error: "Failed to fetch reminders" });
  }
});

// Update reminder (title, due_date, status)
/*router.put("/reminders/:id", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const result = await pool.query(
      "UPDATE reminders SET status = $1 WHERE id = $2 RETURNING *",
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Reminder not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error updating reminder:", err.message);
    res.status(500).json({ error: "Failed to update reminder" });
  }
});
router.put("/reminders/:id", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) return res.status(400).json({ error: "Status is required" });

  try {
    const result = await pool.query(
      "UPDATE reminders SET status = $1 WHERE id = $2 RETURNING *",
      [status, id]
    );

    if (result.rows.length === 0) return res.status(404).json({ error: "Reminder not found" });

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error updating reminder:", err);
    res.status(500).json({ error: "Failed to update reminder" });
  }
});



// Delete reminder
router.delete("/reminders/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM reminders WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Reminder not found" });
    }

    io.emit("remindersUpdated", { id, deleted: true });
    res.json({ message: "Reminder deleted successfully", reminder: result.rows[0] });
  } catch (err) {
    console.error("Error deleting reminder:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});/*


/* ------------------- Notifications ------------------- 
router.post("/notifications", async (req, res) => {
  const { message, user_id } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO notifications (message, user_id) 
       VALUES ($1, $2) 
       RETURNING *`,
      [message, user_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error inserting notification:", err.message);
    res.status(500).json({ error: "Failed to add notification" });
  }
});

/* ------------------- Auth ------------------- 
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query("SELECT * FROM users WHERE email=$1 AND password=$2", [email, password]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    res.json({ message: "Login successful", user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
      [name, email, password]
    );
    res.status(201).json({ message: "Signup successful", user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;*/

/*import express from "express";
import pool from "../config/db.js";
import { io } from "../server.js";
import { fetchRealTimeESG } from "../utils/esgService.js";


const router = express.Router();

/* ------------------- Companies ------------------- 

// Get all companies with their contacts
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name AS company_name, industry, contact 
       FROM companies 
       ORDER BY id`
    );

    // 🔹 Add ESG scores here
    const companiesWithESG = await Promise.all(
      result.rows.map(async (company) => {
        const score = await fetchRealTimeESG(company.company_name);
        return { ...company, esg_score: score };
      })
    );

    res.json(companiesWithESG);
  } catch (err) {
    console.error("Error fetching companies:", err.message);
    res.status(500).json({ error: "Failed to fetch companies" });
  }
});

// 📌 POST new company
router.post("/", async (req, res) => {
  try {
    const { name, industry, contact } = req.body;
    const result = await pool.query(
      "INSERT INTO companies (name, industry, contact) VALUES ($1, $2, $3) RETURNING *",
      [name, industry, contact]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error adding company:", err.message);
    res.status(500).json({ error: "Failed to add company" });
  }
});

// Update a company
router.put("/companies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, industry, contact, esg_score } = req.body;
    const result = await req.pool.query(
      `UPDATE companies
       SET name=$1, industry=$2, contact=$3, esg_score=$4
       WHERE id=$5
       RETURNING *`,
      [name, industry, contact, esg_score, id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: "Company not found" });
    req.io.emit("companiesUpdated", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// Delete a company
router.delete("/companies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await req.pool.query("DELETE FROM companies WHERE id=$1 RETURNING *", [id]);
    if (!result.rows[0]) return res.status(404).json({ error: "Company not found" });
    req.io.emit("companiesUpdated", { id, deleted: true });
    res.json({ message: "Company deleted", company: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

/* ------------------- Contacts ------------------- 

// Get all contacts
// GET contacts with company names
// GET /api/companies
router.get("/companies", async (req, res) => {
  try {
    const result = await req.pool.query(
      "SELECT id, name FROM companies ORDER BY id ASC"
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// Add new contact
/*router.post("/contacts", async (req, res) => {
  try {
    const { name, email, designation, linkedin, company_id } = req.body;

    // Optional: validate company_id exists
    const companyCheck = await req.pool.query(
      "SELECT * FROM companies WHERE id = $1",
      [company_id]
    );
    if (companyCheck.rows.length === 0) {
      return res.status(400).json({ error: "Invalid company_id" });
    }

    const result = await req.pool.query(
      `INSERT INTO contacts (name, email, designation, linkedin, company_id)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [name, email, designation, linkedin, company_id]
    );

    req.io.emit("contactAdded", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});*/
/*router.post("/contacts", async (req, res) => {
  const { name, email, company_id, designation, linkedin } = req.body;

  if (!name || !email || !company_id) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const newContact = await pool.query(
      `INSERT INTO contacts (name, email, company_id, designation, linkedin)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, email, company_id, designation, linkedin]
    );

    res.status(201).json(newContact.rows[0]);
  } catch (err) {
    console.error("Error inserting contact:", err);
    res.status(500).json({ error: "Database error" });
  }
});


// Update a contact
router.put("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, designation, linkedin, company_id } = req.body;
    const result = await req.pool.query(
      `UPDATE contacts
       SET name=$1, email=$2, designation=$3, linkedin=$4, company_id=$5
       WHERE id=$6
       RETURNING *`,
      [name, email, designation, linkedin, company_id, id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: "Contact not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// Delete a contact
router.delete("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await req.pool.query("DELETE FROM contacts WHERE id=$1 RETURNING *", [id]);
    if (!result.rows[0]) return res.status(404).json({ error: "Contact not found" });
    res.json({ message: "Contact deleted", contact: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});*/


/* ------------------- Leads ------------------- */
// Get all leads
/*router.get("/leads", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM leads ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error");
  }
});

// POST new lead
router.post("/leads", async (req, res) => {
  try {
    const { name, company, status, owner } = req.body;
    const result = await pool.query(
      "INSERT INTO leads (name, company, status, owner) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, company, status, owner]
    );
    io.emit("leadsUpdated", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// PUT update lead status
router.put("/leads/:id/status", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const result = await pool.query(
      "UPDATE leads SET status=$1 WHERE id=$2 RETURNING *",
      [status, id]
    );
    io.emit("leadsUpdated", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});*/

/* ------------------- Activities ------------------- */
/*router.get("/activities", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM activities ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/activities", async (req, res) => {
  const { title, description, due_date } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO activities (title, description, due_date) VALUES ($1, $2, $3) RETURNING *",
      [title, description, due_date]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------- Reminders ------------------- 
// POST a new reminder
router.post("/reminders", async (req, res) => {
  try {
    const { title, due_date, status, type } = req.body;
    if (!title || !due_date) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const result = await pool.query(
      "INSERT INTO reminders (title, due_date, status, type) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, due_date, status, type]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE a reminder by ID
router.delete("/reminders/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("DELETE FROM reminders WHERE id = $1 RETURNING *", [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: "Reminder not found" });
    res.json({ message: "Reminder deleted", reminder: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE a reminder by ID
router.put("/reminders/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const result = await pool.query(
      "UPDATE reminders SET status = $1 WHERE id = $2 RETURNING *",
      [status, id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: "Reminder not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});/*

/* ------------------- Dashboard ------------------- */
/*router.get("/summary", async (req, res) => {
  try {
    const companies = await pool.query("SELECT COUNT(*) FROM companies");
    const contacts = await pool.query("SELECT COUNT(*) FROM contacts");
    const leads = await pool.query("SELECT COUNT(*) FROM leads");
    const activities = await pool.query("SELECT COUNT(*) FROM activities");
    res.json({
      totalCompanies: companies.rows[0].count,
      totalContacts: contacts.rows[0].count,
      totalLeads: leads.rows[0].count,
      totalActivities: activities.rows[0].count
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/recent-leads", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM leads ORDER BY id DESC LIMIT 5");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/esg-breakdown", (req, res) => {
  res.json({ environment: 40, social: 35, governance: 25 });
});

/* ------------------- Notifications ------------------- 
router.post("/notifications", async (req, res) => {
  const { message, user_id } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO notifications (message, user_id) 
       VALUES ($1, $2) 
       RETURNING *`,
      [message, user_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error inserting notification:", err.message);
    res.status(500).json({ error: "Failed to add notification" });
  }
});

/* ------------------- Auth ------------------- 
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query("SELECT * FROM users WHERE email=$1 AND password=$2", [email, password]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    res.json({ message: "Login successful", user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
      [name, email, password]
    );
    res.status(201).json({ message: "Signup successful", user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
*/

import express from "express";
import pool from "../config/db.js";
import { io } from "../server.js";

const router = express.Router();

/* ------------------- Companies ------------------- */
router.get("/companies", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT c.id, c.name, c.industry, c.contact,
             COUNT(ct.id) AS contact_count
      FROM companies c
      LEFT JOIN contacts ct ON ct.company_id = c.id
      GROUP BY c.id, c.name, c.industry, c.contact
      ORDER BY c.id ASC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching companies:", err.message);
    res.status(500).json({ error: "Failed to fetch companies" });
  }
});

router.post("/companies", async (req, res) => {
  try {
    const { name, industry, contact } = req.body;
    const result = await pool.query(
      "INSERT INTO companies (name, industry, contact) VALUES ($1, $2, $3) RETURNING *",
      [name, industry, contact]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error adding company:", err.message);
    res.status(500).json({ error: "Failed to add company" });
  }
});

router.put("/companies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, industry, contact, esg_score } = req.body;
    const result = await pool.query(
      `UPDATE companies
       SET name=$1, industry=$2, contact=$3, esg_score=$4
       WHERE id=$5
       RETURNING *`,
      [name, industry, contact, esg_score, id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: "Company not found" });
    io.emit("companiesUpdated", result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

router.delete("/companies/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("DELETE FROM companies WHERE id=$1 RETURNING *", [id]);
    if (!result.rows[0]) return res.status(404).json({ error: "Company not found" });
    io.emit("companiesUpdated", { id, deleted: true });
    res.json({ message: "Company deleted", company: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

/* ------------------- Contacts ------------------- */
router.get("/contacts", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT ct.id, ct.name, ct.email, ct.designation, ct.linkedin, ct.company_id,
             c.name AS company_name
      FROM contacts ct
      LEFT JOIN companies c ON ct.company_id = c.id
      ORDER BY ct.id ASC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching contacts:", err.message);
    res.status(500).json({ error: "Failed to fetch contacts" });
  }
});

router.post("/contacts", async (req, res) => {
  const { name, email, company, designation, linkedin } = req.body;
  if (!name || !email || !company) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  try {
    const newContact = await pool.query(
      `INSERT INTO contacts (name, email, company, designation, linkedin)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, email, company, designation, linkedin]
    );
    res.status(201).json(newContact.rows[0]);
  } catch (err) {
    console.error("Error inserting contact:", err);
    res.status(500).json({ error: "Database error" });
  }
});

router.put("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, designation, linkedin, company_id } = req.body;
    const result = await pool.query(
      `UPDATE contacts
       SET name=$1, email=$2, designation=$3, linkedin=$4, company_id=$5
       WHERE id=$6
       RETURNING *`,
      [name, email, designation, linkedin, company_id, id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: "Contact not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

router.delete("/contacts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("DELETE FROM contacts WHERE id=$1 RETURNING *", [id]);
    if (!result.rows[0]) return res.status(404).json({ error: "Contact not found" });
    res.json({ message: "Contact deleted", contact: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

/* ------------------- Leads ------------------- */
router.get("/leads", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM leads ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("GET /leads error:", err);
    res.status(500).json({ error: "Failed to fetch leads" });
  }
});

router.get("/leads/:id", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM leads WHERE id = $1", [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: "Lead not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch lead" });
  }
});

router.post("/leads", async (req, res) => {
  const { name, email, phone, owner, details, status } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO leads (name, email, phone, owner, details, status)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [name, email || null, phone || null, owner || null, details || null, status || "lead"]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create lead" });
  }
});

router.put("/leads/:id", async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  try {
    const fields = [];
    const values = [];
    let idx = 1;

    for (const key of Object.keys(updates)) {
      fields.push(`${key}=$${idx}`);
      values.push(updates[key]);
      idx++;
    }
    if (fields.length === 0) return res.status(400).json({ error: "No fields to update" });

    values.push(id);
    const query = `UPDATE leads SET ${fields.join(", ")}, updated_at=NOW() WHERE id=$${idx} RETURNING *`;
    const result = await pool.query(query, values);

    if (!result.rows.length) return res.status(404).json({ error: "Lead not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update lead" });
  }
});

router.put("/leads/:id/status", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!status) return res.status(400).json({ error: "Status is required" });

  try {
    const result = await pool.query(
      "UPDATE leads SET status = $1 WHERE id = $2 RETURNING *",
      [status, id]
    );
    if (!result.rows.length) return res.status(404).json({ error: "Lead not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update lead status" });
  }
});

router.delete("/leads/:id", async (req, res) => {
  try {
    const result = await pool.query("DELETE FROM leads WHERE id=$1 RETURNING *", [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: "Lead not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete lead" });
  }
});

router.post("/leads/upload", async (req, res) => {
  const { leads } = req.body;
  if (!leads || !Array.isArray(leads) || leads.length === 0) {
    return res.status(400).json({ error: "No leads provided" });
  }

  try {
    const inserted = [];
    for (const lead of leads) {
      const result = await pool.query(
        `INSERT INTO leads (name, email, phone, owner, details, status)
         VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
        [
          lead.name || "Unknown",
          lead.email || null,
          lead.phone || null,
          lead.owner || null,
          lead.details || null,
          lead.status || "lead",
        ]
      );
      inserted.push(result.rows[0]);
    }
    res.json({ success: true, data: inserted });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Failed to upload leads" });
  }
});

/* ------------------- Activities ------------------- */
router.get("/activities", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM activities ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch activities" });
  }
});

router.post("/activities", async (req, res) => {
  try {
    const { type, title, notes, outcome } = req.body;
    const result = await pool.query(
      `INSERT INTO activities (type, title, notes, outcome, created_at) 
       VALUES ($1, $2, $3, $4, NOW()) 
       RETURNING *`,
      [type, title, notes, outcome]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add activity" });
  }
});

/* ------------------- Reminders ------------------- */
router.get("/reminders", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT id AS reminder_id, title, due_date, status, type, compliance_id
      FROM reminders
      ORDER BY due_date ASC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/reminders/:id", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id AS reminder_id, title, due_date, status, type, compliance_id
       FROM reminders WHERE id = $1`,
      [req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: "Reminder not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/reminders", async (req, res) => {
  try {
    const { title, due_date, status, type, compliance_id } = req.body;
    if (!title || !due_date) return res.status(400).json({ error: "Title and due_date are required" });

    const result = await pool.query(
      `INSERT INTO reminders (title, due_date, status, type, compliance_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id AS reminder_id, title, due_date, status, type, compliance_id`,
      [title, due_date, status || "Pending", type || "Other", compliance_id || null]
    );
    res.json({ message: "Reminder added successfully", reminder: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.put("/reminders/:id", async (req, res) => {
  try {
    const { title, due_date, status, type, compliance_id } = req.body;
    const result = await pool.query(
      `UPDATE reminders
       SET title = COALESCE($1, title),
           due_date = COALESCE($2, due_date),
           status = COALESCE($3, status),
           type = COALESCE($4, type),
           compliance_id = COALESCE($5, compliance_id)
       WHERE id = $6
       RETURNING id AS reminder_id, title, due_date, status, type, compliance_id`,
      [title, due_date, status, type, compliance_id, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: "Reminder not found" });
    res.json({ message: "Reminder updated successfully", reminder: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.delete("/reminders/:id", async (req, res) => {
  try {
    const result = await pool.query(
      `DELETE FROM reminders WHERE id = $1
       RETURNING id AS reminder_id, title, due_date, status, type, compliance_id`,
      [req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: "Reminder not found" });
    res.json({ message: "Reminder deleted successfully", reminder: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

/* ------------------- Dashboard ------------------- */
router.get("/summary", async (req, res) => {
  try {
    const onlineUsers = await pool.query("SELECT COUNT(*) AS count FROM users WHERE status='online'");
    const offlineUsers = await pool.query("SELECT COUNT(*) AS count FROM users WHERE status='offline'");
    const onlineAdmins = await pool.query("SELECT COUNT(*) AS count FROM admins WHERE status='online'");
    const offlineAdmins = await pool.query("SELECT COUNT(*) AS count FROM admins WHERE status='offline'");
    const marketingLeads = await pool.query("SELECT COUNT(*) AS count FROM leads WHERE type='marketing'");

    res.json({
      onlineUsers: parseInt(onlineUsers.rows[0].count),
      offlineUsers: parseInt(offlineUsers.rows[0].count),
      onlineAdmins: parseInt(onlineAdmins.rows[0].count),
      offlineAdmins: parseInt(offlineAdmins.rows[0].count),
      marketingLeads: parseInt(marketingLeads.rows[0].count),
    });
  } catch (err) {
    console.error("Summary error:", err.message);
    res.status(500).json({ error: "Failed to fetch summary" });
  }
});

// Additional analytics route (optional)
router.get("/analytics", async (req, res) => {
  try {
    const events = await pool.query(`SELECT name, COUNT(*) as count FROM events GROUP BY name`);
    const sales = await pool.query(`SELECT status, COUNT(*) as count FROM sales GROUP BY status`);

    res.json({
      eventsLabels: events.rows.map(e => e.name),
      eventsData: events.rows.map(e => parseInt(e.count)),
      salesLabels: sales.rows.map(s => s.status),
      salesData: sales.rows.map(s => parseInt(s.count)),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

/* ------------------- Notifications ------------------- */
router.post("/notifications", async (req, res) => {
  const { message, user_id } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO notifications (message, user_id) VALUES ($1, $2) RETURNING *",
      [message, user_id]
    );
    io.emit("newNotification", result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add notification" });
  }
});

/* ------------------- login ------------------- */
router.get("/login/:role", async (req, res) => {
  const { role } = req.params;
  const table = role === "admin" ? "admins" : "users";

  try {
    const result = await pool.query(`SELECT id, name, email FROM ${table}`);
    res.json(result.rows);
  } catch (err) {
    console.error("Fetch login users error:", err.message);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

router.post("/login", async (req, res) => {
  console.log("Login request body:", req.body);
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    console.log("Missing fields in login request.");
    return res.status(400).json({ error: "Missing credentials" });
  }

  const table = role === "admin" ? "admins" : "users";
  console.log("Using table:", table);

  try {
    const result = await db.query(
      `SELECT id, name FROM ${table} WHERE email = $1 AND password = $2 LIMIT 1`,
      [email, password]
    );
    console.log("Query result:", result.rows);

    if (result.rows.length === 0) {
      console.log("No user found with those credentials");
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const user = result.rows[0];
    console.log("Login success:", user);
    return res.json({ userId: user.id, username: user.name });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

router.post('/logout', async (req, res) => {
  const { userId, role } = req.body;

  try {
    // ✅ Update user status in DB
    // Example:
    await updateUserStatus(userId, role, false); // Mark as offline

    // ✅ Emit updated KPI data via socket
    const updatedStats = await getLatestKpiData();
    req.app.get("io").emit("statusUpdate", updatedStats); // <-- This line is important

    res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({ message: "Logout failed" });
  }
});

router.post("/auth/logout", async (req, res) => {
  const { email, role } = req.body;

  if (!email || !role) {
    return res.status(400).json({ error: "Email and role required" });
  }

  try {
    const table = role === "admin" ? "admins" : "users";

    // ✅ set status offline
    await pool.query(`UPDATE ${table} SET status='offline' WHERE email=$1`, [email]);

    // ✅ fetch counts
    const onlineUsers = await pool.query("SELECT COUNT(*) AS count FROM users WHERE status='online'");
    const offlineUsers = await pool.query("SELECT COUNT(*) AS count FROM users WHERE status='offline'");
    const onlineAdmins = await pool.query("SELECT COUNT(*) AS count FROM admins WHERE status='online'");
    const offlineAdmins = await pool.query("SELECT COUNT(*) AS count FROM admins WHERE status='offline'");

    // ✅ push update via socket
    io.emit("statusUpdate", {
      onlineUsers: parseInt(onlineUsers.rows[0].count),
      offlineUsers: parseInt(offlineUsers.rows[0].count),
      onlineAdmins: parseInt(onlineAdmins.rows[0].count),
      offlineAdmins: parseInt(offlineAdmins.rows[0].count),
    });

    res.json({ message: "Logout successful" });
  } catch (err) {
    console.error("Logout error:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
});
//------------------------signup-------------------//
router.post("/auth/signup", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
      [name, email, password]
    );
    res.status(201).json({ message: "Signup successful", user: result.rows[0] });
  } catch (err) {
    console.error("Signup error:", err.message);
    res.status(500).json({ error: "Failed to signup" });
  }
});

router.post("/auth/login", async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({ error: "Email, password, and role required" });
  }

  try {
    const table = role === "admin" ? "admins" : "users";

    // ✅ check credentials
    const result = await pool.query(
      `SELECT * FROM ${table} WHERE email=$1 AND password=$2`,
      [email, password]
    );

    if (!result.rows.length) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // ✅ set status online
    await pool.query(`UPDATE ${table} SET status='online' WHERE email=$1`, [email]);

    // ✅ fetch counts
    const onlineUsers = await pool.query("SELECT COUNT(*) AS count FROM users WHERE status='online'");
    const offlineUsers = await pool.query("SELECT COUNT(*) AS count FROM users WHERE status='offline'");
    const onlineAdmins = await pool.query("SELECT COUNT(*) AS count FROM admins WHERE status='online'");
    const offlineAdmins = await pool.query("SELECT COUNT(*) AS count FROM admins WHERE status='offline'");

    // ✅ push update via socket
    io.emit("statusUpdate", {
      onlineUsers: parseInt(onlineUsers.rows[0].count),
      offlineUsers: parseInt(offlineUsers.rows[0].count),
      onlineAdmins: parseInt(onlineAdmins.rows[0].count),
      offlineAdmins: parseInt(offlineAdmins.rows[0].count),
    });

    res.json({ message: "Login successful", user: result.rows[0] });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/auth/signup/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, password } = req.body;

  try {
    await pool.query(
      "UPDATE users SET name=$1, email=$2, password=$3 WHERE id=$4",
      [name, email, password, id]
    );
    res.json({ message: "User updated successfully" });
  } catch (err) {
    console.error("Update signup user error:", err.message);
    res.status(500).json({ error: "Failed to update user" });
  }
});
router.delete("/auth/signup/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM users WHERE id=$1", [id]);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error("Delete signup user error:", err.message);
    res.status(500).json({ error: "Failed to delete user" });
  }
});


/* ------------------- Analytics ------------------- */
router.get("/analytics", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM analytics ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("GET /analytics error:", err.message);
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

router.post("/analytics", async (req, res) => {
  const { user_id, metric_name, metric_value } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO analytics (user_id, metric_name, metric_value)
       VALUES ($1, $2, $3) RETURNING *`,
      [user_id, metric_name, metric_value]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error("POST /analytics error:", err.message);
    res.status(500).json({ error: "Failed to insert analytics" });
  }
});


/* ================= PERFORMANCE BENCHMARKING ================= */
router.get("/performance-benchmarking", async (req, res) => {
  try {
    // Get performance scores from database
    const result = await pool.query(`
      SELECT 
        COALESCE(AVG(industry_avg), 0) as industry_avg,
        COALESCE(AVG(your_score), 0) as your_score,
        COALESCE(MAX(top_performer), 0) as top_performer,
        COALESCE(AVG(peers_avg), 0) as peers_avg
      FROM performance_data
      WHERE created_at >= NOW() - INTERVAL '30 days'
    `);

    if (result.rows.length > 0) {
      res.json({
        performanceScores: [
          parseFloat(result.rows[0].industry_avg) || 0,
          parseFloat(result.rows[0].your_score) || 0,
          parseFloat(result.rows[0].top_performer) || 0,
          parseFloat(result.rows[0].peers_avg) || 0
        ]
      });
    } else {
      res.json({ performanceScores: [0, 0, 0, 0] });
    }
  } catch (err) {
    console.error("Performance benchmarking error:", err);
    res.status(500).json({ error: "Failed to fetch performance data" });
  }
});

/* ================= EVENTS DATA ================= */
router.get("/events", async (req, res) => {
  try {
    // Get events count grouped by date for the chart
    const result = await pool.query(`
      SELECT 
        DATE(created_at) as event_date,
        COUNT(*) as event_count
      FROM activities
      WHERE created_at >= NOW() - INTERVAL '7 days'
      GROUP BY DATE(created_at)
      ORDER BY event_date ASC
    `);

    const labels = result.rows.map(row => 
      new Date(row.event_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    );
    const data = result.rows.map(row => parseInt(row.event_count));

    res.json({
      eventsLabels: labels,
      eventsData: data
    });
  } catch (err) {
    console.error("Events data error:", err);
    res.status(500).json({ error: "Failed to fetch events data" });
  }
});

/* ================= DEVICE STATS ================= */
router.get("/device-stats", async (req, res) => {
  try {
    // Calculate uptime from server start
    const uptimeSeconds = process.uptime();
    const days = Math.floor(uptimeSeconds / 86400);
    const hours = Math.floor((uptimeSeconds % 86400) / 3600);

    // Get first activity timestamp
    const firstSeenResult = await pool.query(`
      SELECT MIN(created_at) as first_seen FROM activities
    `);

    // Get last data collection time
    const collectedTimeResult = await pool.query(`
      SELECT MAX(created_at) as last_collected FROM analytics_kpis
    `);

    // Calculate memory usage (in GB)
    const memUsage = process.memoryUsage();
    const memoryGB = (memUsage.heapUsed / 1024 / 1024 / 1024).toFixed(2);

    res.json({
      uptime: `${days} Days, ${hours} hours`,
      firstSeen: firstSeenResult.rows[0]?.first_seen 
        ? new Date(firstSeenResult.rows[0].first_seen).toLocaleDateString()
        : "--",
      collectedTime: collectedTimeResult.rows[0]?.last_collected
        ? new Date(collectedTimeResult.rows[0].last_collected).toLocaleString()
        : "--",
      memory: `${memoryGB}GB`
    });
  } catch (err) {
    console.error("Device stats error:", err);
    res.status(500).json({ error: "Failed to fetch device stats" });
  }
});

/* ================= LIVE REMINDERS ================= */
router.get("/live", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT id, title, due_date, status
      FROM reminders
      WHERE due_date >= CURRENT_DATE
        AND due_date <= CURRENT_DATE + INTERVAL '7 days'
        AND status != 'Completed'
      ORDER BY due_date ASC
      LIMIT 5
    `);
    res.json(result.rows);
  } catch (err) {
    console.error("Live reminders error:", err);
    res.status(500).json({ error: "Failed to fetch reminders" });
  }
});


/* ================= REAL-TIME NOTIFICATIONS ================= */
router.get("/notifications/recent", async (req, res) => {
  try {
    // Get recent notifications (last 24 hours)
    const result = await pool.query(`
      SELECT 
        'notification' as type,
        message as title,
        created_at as timestamp
      FROM notifications
      WHERE created_at >= NOW() - INTERVAL '24 hours'
      ORDER BY created_at DESC
      LIMIT 6
    `);

    res.json(result.rows.map(row => ({
      type: row.type,
      title: row.title,
      timestamp: new Date(row.timestamp).toLocaleString()
    })));
  } catch (err) {
    console.error("Recent notifications error:", err);
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
});

/* ================= SALES ANALYTICS ================= */
router.get("/sales-analytics", async (req, res) => {
  try {
    // Get online/offline users count
    const onlineUsers = await pool.query(
      "SELECT COUNT(*) as count FROM users WHERE status='online'"
    );
    const offlineUsers = await pool.query(
      "SELECT COUNT(*) as count FROM users WHERE status='offline'"
    );

    // Get marketing leads count
    const marketingLeads = await pool.query(
      "SELECT COUNT(*) as count FROM leads WHERE status='lead'"
    );

    // Get sales trend data (last 7 days)
    const salesTrend = await pool.query(`
      SELECT 
        DATE(created_at) as sale_date,
        COUNT(*) as sale_count
      FROM leads
      WHERE created_at >= NOW() - INTERVAL '7 days'
      GROUP BY DATE(created_at)
      ORDER BY sale_date ASC
    `);

    const labels = salesTrend.rows.map(row => 
      new Date(row.sale_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    );
    const data = salesTrend.rows.map(row => parseInt(row.sale_count));

    res.json({
      salesOnline: parseInt(onlineUsers.rows[0]?.count || 0),
      salesOffline: parseInt(offlineUsers.rows[0]?.count || 0),
      marketingLeads: parseInt(marketingLeads.rows[0]?.count || 0),
      salesLabels: labels,
      salesData: data
    });
  } catch (err) {
    console.error("Sales analytics error:", err);
    res.status(500).json({ error: "Failed to fetch sales analytics" });
  }
});

/* ================= COMBINED DASHBOARD DATA ================= */
// Single endpoint to fetch all dashboard data at once (optional - for efficiency)
router.get("/all-widgets", async (req, res) => {
  try {
    // Fetch all data in parallel
    const [performance, events, deviceStats, reminders, notifications, sales] = await Promise.all([
      fetch("http://localhost:3001/api/dashboard/performance-benchmarking"),
      fetch("http://localhost:3001/api/dashboard/events"),
      fetch("http://localhost:3001/api/dashboard/device-stats"),
      fetch("http://localhost:3001/api/dashboard/reminders/live"),
      fetch("http://localhost:3001/api/dashboard/notifications/recent"),
      fetch("http://localhost:3001/api/dashboard/sales-analytics")
    ].map(p => p.then(r => r.json())));

    res.json({
      performance,
      events,
      deviceStats,
      reminders,
      notifications,
      sales
    });
  } catch (err) {
    console.error("All widgets error:", err);
    res.status(500).json({ error: "Failed to fetch dashboard data" });
  }
});

export default router;

