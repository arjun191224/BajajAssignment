// backend/index.js
// Express server entry point
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const bfhlRouter = require("./routes/bfhl");

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────────
// Enable CORS globally so the frontend (different origin) can call the API
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// ── Routes ──────────────────────────────────────────────────
app.use("/bfhl", bfhlRouter);

// Health-check endpoint
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "BFHL API is running." });
});

// ── Start Server ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅  Server running at http://localhost:${PORT}`);
});

module.exports = app;
