import db from "../config/db.js";
import bcrypt from "bcryptjs";
import { io } from "../server.js";

// Emit KPI updates
export const emitKpiUpdates = async () => {
  try {
    const result = await db.query(`
      SELECT 'users' AS role,
             COUNT(*) FILTER (WHERE status = 'online') AS online,
             COUNT(*) FILTER (WHERE status = 'offline') AS offline
      FROM users
      UNION ALL
      SELECT 'admins' AS role,
             COUNT(*) FILTER (WHERE status = 'online') AS online,
             COUNT(*) FILTER (WHERE status = 'offline') AS offline
      FROM admins;
    `);

    const analytics = {};
    result.rows.forEach(row => {
      analytics[row.role] = {
        onlineUsers: parseInt(row.online, 10) || 0,
        offlineUsers: parseInt(row.offline, 10) || 0
      };
    });

    io.emit("statusUpdate", analytics); // 🔥 Real-time emit
    return analytics;
  } catch (err) {
    console.error("Error emitting KPI update:", err);
    return {};
  }
};

// Login handler
// Login handler
export const loginHandler = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    // Default to "user" if role is missing or incorrect
    const userRole = role && role.toLowerCase() === "admin" ? "admin" : "user";
    const table = userRole === "admin" ? "admins" : "users";

    //console.log("Login attempt:", { email, role, userRole });
    console.log("Login attempt:", req.body);


    const result = await db.query(
      `SELECT id, email, password, role FROM ${table} WHERE email = $1`,
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const user = result.rows[0];

    let passwordMatch = false;
    if (userRole === "admin") {
  // ✅ Compare hashed admin password using bcrypt
  passwordMatch = await bcrypt.compare(password, user.password);
} else {
  // Users have hashed passwords too
  passwordMatch = await bcrypt.compare(password, user.password);
}


    if (!passwordMatch) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    await db.query(`UPDATE ${table} SET status = 'online' WHERE id = $1`, [user.id]);

    const analytics = await emitKpiUpdates();

    return res.json({
      message: "Login successful",
      userId: user.id,
      isadmin: userRole === "admin",
      analytics,
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Login failed" });
  }
};


// Logout handler
export const logoutHandler = async (req, res) => {
  try {
    const { userId, role } = req.body;

    if (!userId || !role) {
      return res.status(400).json({ error: "User ID and role are required." });
    }

    const table = role === "admin" ? "admins" : "users";

    await db.query(`UPDATE ${table} SET status = 'offline' WHERE id = $1`, [userId]);

    const analytics = await emitKpiUpdates(); // ⚡ Emit KPI updates instantly

    return res.json({
      message: "Logout successful",
      analytics,
    });
  } catch (err) {
    console.error("Logout error:", err);
    return res.status(500).json({ error: "Logout failed" });
  }
};
