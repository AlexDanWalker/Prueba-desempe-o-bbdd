// routers/invoices.js
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// CREATE
router.post("/", (req, res) => {
  const { invoice_number, client_id, issue_date, due_date, total_amount, status, notes } = req.body;
  if (!invoice_number || !client_id || !issue_date || total_amount == null) {
    return res.status(400).json({ error: "invoice_number, client_id, issue_date and total_amount are required" });
  }

  const sql = `INSERT INTO invoices (invoice_number, client_id, issue_date, due_date, total_amount, status, notes)
               VALUES (?, ?, ?, ?, ?, ?, ?)`;
  db.query(sql, [invoice_number, client_id, issue_date, due_date || null, total_amount, status || "Pending", notes || null], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Invoice created", id: result.insertId });
  });
});

// READ ALL
router.get("/", (req, res) => {
  const sql = `SELECT i.*, c.name AS client_name, c.email AS client_email
               FROM invoices i
               JOIN clients c ON i.client_id = c.id
               ORDER BY i.issue_date DESC`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// READ ONE
router.get("/:id", (req, res) => {
  db.query("SELECT * FROM invoices WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result[0] || null);
  });
});

// UPDATE
router.put("/:id", (req, res) => {
  const { invoice_number, client_id, issue_date, due_date, total_amount, status, notes } = req.body;
  if (!invoice_number || !client_id || !issue_date || total_amount == null) {
    return res.status(400).json({ error: "invoice_number, client_id, issue_date and total_amount are required" });
  }

  const sql = `UPDATE invoices SET invoice_number = ?, client_id = ?, issue_date = ?, due_date = ?, total_amount = ?, status = ?, notes = ? WHERE id = ?`;
  db.query(sql, [invoice_number, client_id, issue_date, due_date || null, total_amount, status || "Pending", notes || null, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Invoice updated" });
  });
});

// DELETE
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM invoices WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Invoice deleted" });
  });
});

module.exports = router;