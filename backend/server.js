import express from "express";
import cors from "cors";
import pool from "./db.js";

const app = express();
const PORT = 5000;

// Allow your React frontend
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.get("/users", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users");
    res.json(result.rows);
  } catch (err) {
    console.error("DB error:", err);
    res.status(500).json({ error: "Something broke, check logs" });
  }
});

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Backend is alive 🔥" });
});

app.get("/services", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT service_key AS id, name FROM services"
    );
    res.json(result.rows);
  } catch (err) {
    console.error("DB error:", err);
    res.status(500).json({ error: "Database exploded. Check logs." });
  }
});

// Get providers for a specific service
app.get("/providers", (req, res) => {
  const service = req.query.service;

  const data = {
    doctor: [
      { id: "doc1", name: "Dr. Ramesh" },
      { id: "doc2", name: "Dr. Anita" },
      { id: "doc3", name: "Dr. John" },
    ],
    dentist: [
      { id: "den1", name: "Dr. Joseph" },
      { id: "den2", name: "Dr. Nisha" },
      { id: "den3", name: "Dr. Akash" },
    ],
    electrician: [
      { id: "ele1", name: "Raj Electric Works" },
      { id: "ele2", name: "Sunny Electrician" },
      { id: "ele3", name: "Prakash Electricals" },
    ],
    salon: [
      { id: "sal1", name: "Ruby salon" },
      { id: "sal2", name: "Naturals salon" },
      { id: "sal3", name: "Fair salon" },
    ],
  };

  res.json(data[service] || []);
});

// Get available dates for a specific provider
app.get("/dates", (req, res) => {
  const provider = req.query.provider;

  const data = {
    // Doctors
    doc1: [
      { id: "date1", date: "2025-11-20", day: "Thursday" },
      { id: "date2", date: "2025-11-22", day: "Saturday" },
      { id: "date3", date: "2025-11-25", day: "Tuesday" },
    ],
    doc2: [
      { id: "date1", date: "2025-11-21", day: "Friday" },
      { id: "date2", date: "2025-11-23", day: "Sunday" },
      { id: "date3", date: "2025-11-26", day: "Wednesday" },
    ],
    doc3: [
      { id: "date1", date: "2025-11-20", day: "Thursday" },
      { id: "date2", date: "2025-11-24", day: "Monday" },
      { id: "date3", date: "2025-11-27", day: "Thursday" },
    ],
    // Dentists
    den1: [
      { id: "date1", date: "2025-11-21", day: "Friday" },
      { id: "date2", date: "2025-11-23", day: "Sunday" },
      { id: "date3", date: "2025-11-28", day: "Friday" },
    ],
    den2: [
      { id: "date1", date: "2025-11-22", day: "Saturday" },
      { id: "date2", date: "2025-11-24", day: "Monday" },
      { id: "date3", date: "2025-11-29", day: "Saturday" },
    ],
    den3: [
      { id: "date1", date: "2025-11-20", day: "Thursday" },
      { id: "date2", date: "2025-11-25", day: "Tuesday" },
      { id: "date3", date: "2025-11-30", day: "Sunday" },
    ],
    // Electricians
    ele1: [
      { id: "date1", date: "2025-11-20", day: "Thursday" },
      { id: "date2", date: "2025-11-21", day: "Friday" },
      { id: "date3", date: "2025-11-22", day: "Saturday" },
    ],
    ele2: [
      { id: "date1", date: "2025-11-23", day: "Sunday" },
      { id: "date2", date: "2025-11-24", day: "Monday" },
      { id: "date3", date: "2025-11-25", day: "Tuesday" },
    ],
    ele3: [
      { id: "date1", date: "2025-11-26", day: "Wednesday" },
      { id: "date2", date: "2025-11-27", day: "Thursday" },
      { id: "date3", date: "2025-11-28", day: "Friday" },
    ],
  };

  res.json(data[provider] || []);
});

app.listen(PORT, () => {
  console.log(`🔥 Server running at http://localhost:${PORT}`);
});
