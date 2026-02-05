import { Router } from "express";
import pool from "../db.js";

const router = Router();

// GET /api/todos — return all todos ordered by created_at
router.get("/", async (_req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, text, completed FROM todos ORDER BY created_at ASC"
    );
    res.json(result.rows);
  } catch (err) {
    console.error("GET /api/todos error:", err);
    res.status(500).json({ error: "Failed to fetch todos" });
  }
});

// POST /api/todos — create a todo
router.post("/", async (req, res) => {
  const { text } = req.body;
  if (!text || typeof text !== "string" || !text.trim()) {
    res.status(400).json({ error: "text is required" });
    return;
  }
  try {
    const result = await pool.query(
      "INSERT INTO todos (text) VALUES ($1) RETURNING id, text, completed",
      [text.trim()]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("POST /api/todos error:", err);
    res.status(500).json({ error: "Failed to create todo" });
  }
});

// PATCH /api/todos/:id — update a todo
router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  if (typeof completed !== "boolean") {
    res.status(400).json({ error: "completed (boolean) is required" });
    return;
  }
  try {
    const result = await pool.query(
      "UPDATE todos SET completed = $1 WHERE id = $2 RETURNING id, text, completed",
      [completed, id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: "Todo not found" });
      return;
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error("PATCH /api/todos/:id error:", err);
    res.status(500).json({ error: "Failed to update todo" });
  }
});

// DELETE /api/todos/:id — delete a todo
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      "DELETE FROM todos WHERE id = $1 RETURNING id",
      [id]
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: "Todo not found" });
      return;
    }
    res.status(204).send();
  } catch (err) {
    console.error("DELETE /api/todos/:id error:", err);
    res.status(500).json({ error: "Failed to delete todo" });
  }
});

export default router;
