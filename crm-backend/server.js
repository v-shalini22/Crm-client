/*import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import db from "./config/db.js";

import loginKpiRoutes from "./routes/loginKpiRoutes.js";
import routes from "./routes/index.js";
import complianceKpiRoutes from "./routes/complianceKpiRoutes.js";
import reminderKpiRoutes from "./routes/reminderKpiRoutes.js";
import analyticsKpiRoutes from "./routes/analyticsKpiRoutes.js";
import activityKpiRoutes from "./routes/activityKpiRoutes.js";
import companiesKpiRoutes from "./routes/companiesKpiRoutes.js";
import contactsKpiRoutes from "./routes/contactsKpiRoutes.js";
import leadPipelineKpiRoutes from "./routes/leadPipelineKpiRoutes.js";
import notificationsKpiRoutes from "./routes/notificationsKpiRoutes.js";
import reportsKpiRoutes from "./routes/reportsKpiRoutes.js";
import signupKpiRoutes from "./routes/signupKpiRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  req.db = db;
  next();
});

const server = http.createServer(app);
export const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] }
});

app.use((req, res, next) => {
  req.io = io;
  next();
});

app.use("/api/login-kpis", loginKpiRoutes);
app.use("/api", routes);
app.use("/api/compliances-kpis", complianceKpiRoutes);
app.use("/api/reminders-kpis", reminderKpiRoutes);
app.use("/api/analytics-kpis", analyticsKpiRoutes);
app.use("/api/activity-kpis", activityKpiRoutes);
app.use("/api/companies-kpis", companiesKpiRoutes);
app.use("/api/contacts-kpis", contactsKpiRoutes);
app.use("/api/lead-pipeline-kpis", leadPipelineKpiRoutes);
app.use("/api/notifications-kpis", notificationsKpiRoutes);
app.use("/api/reports-kpis", reportsKpiRoutes);
app.use("/api/signup-kpis", signupKpiRoutes);

app.get("/", (req, res) => res.json({ status: "ok", message: "CRM Backend running" }));

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
*/
// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import db from "./config/db.js";

// import all routes
import loginKpiRoutes from "./routes/loginKpiRoutes.js";
import routes from "./routes/index.js";
import complianceKpiRoutes from "./routes/complianceKpiRoutes.js";
import reminderKpiRoutes from "./routes/reminderKpiRoutes.js";
import analyticsKpiRoutes from "./routes/analyticsKpiRoutes.js";
import activityKpiRoutes from "./routes/activityKpiRoutes.js";
import companiesKpiRoutes from "./routes/companiesKpiRoutes.js";
import contactsKpiRoutes from "./routes/contactsKpiRoutes.js";
import leadPipelineKpiRoutes from "./routes/leadPipelineKpiRoutes.js";
import notificationsKpiRoutes from "./routes/notificationsKpiRoutes.js";
import reportsKpiRoutes from "./routes/reportsKpiRoutes.js";
import signupKpiRoutes from "./routes/signupKpiRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Attach DB to all requests
app.use((req, res, next) => {
  req.db = db;
  next();
});

// HTTP + Socket.IO setup
const server = http.createServer(app);
export const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

// Socket connection log (optional)
io.on("connection", (socket) => {
  console.log("🔌 Client connected:", socket.id);
});

// ✅ Mount routes
app.use("/api/login-kpis", loginKpiRoutes);
app.use("/api", routes);
app.use("/api/compliances-kpis", complianceKpiRoutes);
app.use("/api/reminders-kpis", reminderKpiRoutes);
app.use("/api/analytics-kpis", analyticsKpiRoutes);
app.use("/api/activity-kpis", activityKpiRoutes);
app.use("/api/companies-kpis", companiesKpiRoutes);
app.use("/api/contacts-kpis", contactsKpiRoutes);
app.use("/api/lead-pipeline-kpis", leadPipelineKpiRoutes);
app.use("/api/notifications-kpis", notificationsKpiRoutes);
app.use("/api/reports-kpis", reportsKpiRoutes);
app.use("/api/signup-kpis", signupKpiRoutes);

// Health check
app.get("/", (req, res) => res.json({ status: "ok", message: "CRM Backend running" }));

// Start server
server.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
