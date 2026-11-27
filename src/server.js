
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pool = require("./db");
const authRoutes = require("./routes/auth");
const {
  authenticateToken,
  authorizeRole,
} = require("./middleware/authMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

// Basic route
app.get("/", (req, res) => {
  res.json({
    message: "CleanTech Day 11 Authentication API is running",
  });
});

// Database health check
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT NOW()");
    res.json({
      success: true,
      message: "PostgreSQL connected successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// Register and login
app.use("/api/auth", authRoutes);

// Protected endpoint: any authenticated user
app.get(
  "/api/protected",
  authenticateToken,
  (req, res) => {
    res.json({
      success: true,
      message: "You accessed a protected route!",
      user: req.user,
    });
  }
);

// Admin-only endpoint
app.get(
  "/api/admin",
  authenticateToken,
  authorizeRole("admin"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome, admin!",
    });
  }
);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Day 11 API running on http://localhost:${PORT}`);
});
