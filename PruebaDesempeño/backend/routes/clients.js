// routers/clients.js
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// CREATE
router.post("/", (req, res) => {
  const { name, email, phone, document_number } = req.body;
  if (!name || !email) return res.status(400).json({ error: "name and email are required" });

  const sql = "INSERT INTO clients (name, email, phone, document_number) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, phone || null, document_number || null], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Client created", id: result.insertId });
  });
});

// READ ALL
router.get("/", (req, res) => {
  db.query("SELECT * FROM clients ORDER BY name", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// READ ONE
router.get("/:id", (req, res) => {
  db.query("SELECT * FROM clients WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result[0] || null);
  });
});

// UPDATE
router.put("/:id", (req, res) => {
  const { name, email, phone, document_number } = req.body;
  if (!name || !email) return res.status(400).json({ error: "name and email are required" });

  const sql = "UPDATE clients SET name = ?, email = ?, phone = ?, document_number = ? WHERE id = ?";
  db.query(sql, [name, email, phone || null, document_number || null, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Client updated" });
  });
});

// DELETE
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM clients WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Client deleted" });
  });
});

module.exports = router;