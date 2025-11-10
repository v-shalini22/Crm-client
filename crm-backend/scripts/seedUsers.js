/*import pg from "pg";
import bcrypt from "bcryptjs";
import promptSync from "prompt-sync";

const prompt = promptSync();

const { Pool } = pg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "crm_db",
  password: "964573",
  port: 5432,
});

async function seedUsers() {
  try {
    console.log("⚡ Enter details for admin user:");
    const adminEmail = prompt("Admin email: ");
    const adminPass = prompt.hide("Admin password: ");

    console.log("\n⚡ Enter details for regular user:");
    const userEmail = prompt("User email: ");
    const userPass = prompt.hide("User password: ");

    if (!adminEmail || !adminPass || !userEmail || !userPass) {
      console.error("❌ Email and password cannot be empty.");
      process.exit(1);
    }

    // Clear existing users
    await pool.query("DELETE FROM users");

    const hashedAdmin = await bcrypt.hash(adminPass, 10);
    const hashedUser = await bcrypt.hash(userPass, 10);

    // Insert Admin
    await pool.query(
      "INSERT INTO users (email, password, isadmin, status) VALUES ($1, $2, $3, $4)",
      [adminEmail, hashedAdmin, true, "offline"]
    );

    // Insert Regular User
    await pool.query(
      "INSERT INTO users (email, password, isadmin, status) VALUES ($1, $2, $3, $4)",
      [userEmail, hashedUser, false, "offline"]
    );

    console.log("\n✅ Users seeded successfully.");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding users:", error);
    process.exit(1);
  }
}

seedUsers();
*/
// scripts/seedUsers.js
import bcrypt from "bcrypt";
import pool from "../config/db.js";

const seedUsers = async () => {
  try {
    console.log("🌱 Seeding users...");

    const users = [
      {
        name: "Admin",
        email: "superadmin@test.com",
        password: await bcrypt.hash("Admin@123", 10),
        role: "admin",
      },
      {
        name: "CRM User",
        email: "CrmUser@gmail.com",
        password: await bcrypt.hash("User@2222", 10),
        role: "user",
      },
    ];

    for (const user of users) {
      await pool.query(
        `INSERT INTO users (name, email, password, role)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (email) DO NOTHING`,
        [user.name, user.email, user.password, user.role]
      );
    }

    console.log("✅ Users seeded successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding users:", err);
    process.exit(1);
  }
};

seedUsers();
