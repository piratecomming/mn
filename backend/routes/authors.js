import express from "express";
import db from "../db.js";

const router = express.Router();

// Get all authors
router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM AUTHOR");
  res.json(rows);
});

// Add an author
router.post("/", async (req, res) => {
  const { name, address, email } = req.body;
  const [result] = await db.query(
    "INSERT INTO AUTHOR (name, address, email) VALUES (?, ?, ?)",
    [name, address, email]
  );
  res.json({ id: result.insertId, name, address, email });
});

export default router;
