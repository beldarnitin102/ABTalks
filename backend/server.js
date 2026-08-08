import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB, dbConnected } from "./config/db.js";
import { initMailer } from "./utils/mailer.js";
import authRoutes from "./routes/auth.js";
import studentRoutes from "./routes/student.js";
import dayRoutes from "./routes/day.js";
  
const app = express();

app.use(express.json({ limit: "1mb" }));

const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((s) => s.trim());
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin) || allowedOrigins.includes("*")) {
        return cb(null, true);
      }
      return cb(null, false);
    },
    credentials: true,
  })
);

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, db: dbConnected ? "connected" : "mock-mode", time: new Date().toISOString() });
});

app.use("/api/auth", authRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/day", dayRoutes);

app.use((req, res) => {
  res.status(404).json({ ok: false, error: "Not found" });
});

// Global error handler — guarantees the API responds with JSON instead of
// crashing the process on an unexpected error in any route.
app.use((err, _req, res, _next) => {
  console.error("[server] Unhandled error:", err);
  res.status(500).json({ ok: false, error: "Something went wrong on our side. Please try again." });
});

// Never let an unexpected async error kill the process.
process.on("unhandledRejection", (reason) => {
  console.error("[server] Unhandled promise rejection:", reason);
});
process.on("uncaughtException", (err) => {
  console.error("[server] Uncaught exception:", err);
});

const PORT = process.env.PORT || 5000;

async function start() {
  await connectDB();
  // initMailer does SMTP verification which can be slow or unreachable
  // (e.g. when SMTP_PASS is not yet set). Fire-and-forget: the server
  // starts immediately and the mailer result is logged without blocking.
  initMailer().catch((err) =>
    console.warn("[mailer] Background init error (non-fatal):", err.message)
  );
  app.listen(PORT, () => {
    console.log(`[server] ABTalks API listening on port ${PORT} (db: ${dbConnected ? "mongodb" : "mock"})`);
  });
}

start();
