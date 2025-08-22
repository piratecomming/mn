import express from "express";
import db from "../db.js";

const router = express.Router();

// Get all books
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM BOOK");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch books" });
  }
});

// Add a book
router.post("/", async (req, res) => {
  try {
    const { name, page_count, isbn, publisher_id } = req.body;

    // Backend validation
    if (!name || !isbn || !publisher_id || page_count === undefined) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const pageCountNum = parseInt(page_count);
    if (isNaN(pageCountNum)) {
      return res.status(400).json({ error: "page_count must be a valid integer" });
    }

    const [result] = await db.query(
      "INSERT INTO BOOK (name, page_count, isbn, publisher_id) VALUES (?, ?, ?, ?)",
      [name, pageCountNum, isbn, publisher_id]
    );

    res.status(201).json({ id: result.insertId, name, page_count: pageCountNum, isbn, publisher_id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add book" });
  }
});

export default router;
