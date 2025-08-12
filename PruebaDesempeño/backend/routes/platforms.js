// routers/platforms.js
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// CREATE
router.post("/", (req, res) => {
  const { name, code } = req.body;
  if (!name) return res.status(400).json({ error: "Platform name is required" });

  const sql = "INSERT INTO platforms (name, code) VALUES (?, ?)";
  db.query(sql, [name, code || null], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Platform created", id: result.insertId });
  });
});

// READ ALL
router.get("/", (req, res) => {
  db.query("SELECT * FROM platforms ORDER BY name", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// READ ONE
router.get("/:id", (req, res) => {
  db.query("SELECT * FROM platforms WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result[0] || null);
  });
});

// UPDATE
router.put("/:id", (req, res) => {
  const { name, code } = req.body;
  if (!name) return res.status(400).json({ error: "Platform name is required" });

  const sql = "UPDATE platforms SET name = ?, code = ? WHERE id = ?";
  db.query(sql, [name, code || null, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Platform updated" });
  });
});

// DELETE
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM platforms WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Platform deleted" });
  });
});

module.exports = router;