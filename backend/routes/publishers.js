import express from "express";
import db from "../db.js";

const router = express.Router();

// Get all publishers
router.get("/", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM PUBLISHER");
  res.json(rows);
});

// Add a publisher
router.post("/", async (req, res) => {
  const { name, address, email } = req.body;
  const [result] = await db.query(
    "INSERT INTO PUBLISHER (name, address, email) VALUES (?, ?, ?)",
    [name, address, email]
  );
  res.json({ id: result.insertId, name, address, email });
});

export default router;
