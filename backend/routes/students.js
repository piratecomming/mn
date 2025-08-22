import express from "express";
import db from "../db.js";

const router = express.Router();

// Get all students
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM STUDENT");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

// Add a student
router.post("/", async (req, res) => {
  const { name, address, email } = req.body;
  try {
    const [result] = await db.query(
      "INSERT INTO STUDENT (name, address, email) VALUES (?, ?, ?)",
      [name, address, email]
    );
    res.json({ id: result.insertId, name, address, email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add student" });
  }
});

export default router;
