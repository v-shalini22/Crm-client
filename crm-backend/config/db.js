// db.js
/*import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "crm_db",
  password: process.env.DB_PASS || "964573",
  port: process.env.DB_PORT || 5432,
});

// ✅ Test the database connection
pool.connect()
  .then(client => {
    console.log("✅ Connected to PostgreSQL successfully!");
    client.release();
  })
  .catch(err => {
    console.error("❌ Database connection error:", err.message);
  });

export default pool;*/
// db.js
import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();
const { Pool } = pkg;

// Create a new Pool instance using environment variables or defaults
const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "crm_db",
  password: process.env.DB_PASS || "964573",
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
});

// Test the database connection
(async () => {
  try {
    const client = await pool.connect();
    console.log("✅ Connected to PostgreSQL successfully!");
    client.release();
  } catch (err) {
    console.error("❌ Database connection error:", err.message);
    process.exit(1); // Exit if DB connection fails
  }
})();

export default pool;

