// routers/transactions.js
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// CREATE
router.post("/", (req, res) => {
  const { transaction_date, amount, platform_id, client_id, invoice_id, reference } = req.body;
  if (!transaction_date || amount == null || !platform_id || !client_id) {
    return res.status(400).json({ error: "transaction_date, amount, platform_id and client_id are required" });
  }

  const sql = `INSERT INTO transactions (transaction_date, amount, platform_id, client_id, invoice_id, reference)
               VALUES (?, ?, ?, ?, ?, ?)`;
  db.query(sql, [transaction_date, amount, platform_id, client_id, invoice_id || null, reference || null], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Transaction created", id: result.insertId });
  });
});

// READ ALL
router.get("/", (req, res) => {
  const sql = `SELECT t.*, p.name AS platform_name, c.name AS client_name, i.invoice_number
               FROM transactions t
               LEFT JOIN platforms p ON t.platform_id = p.id
               LEFT JOIN clients c ON t.client_id = c.id
               LEFT JOIN invoices i ON t.invoice_id = i.id
               ORDER BY t.transaction_date DESC`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// READ ONE
router.get("/:id", (req, res) => {
  db.query("SELECT * FROM transactions WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(result[0] || null);
  });
});

// UPDATE
router.put("/:id", (req, res) => {
  const { transaction_date, amount, platform_id, client_id, invoice_id, reference } = req.body;
  if (!transaction_date || amount == null || !platform_id || !client_id) {
    return res.status(400).json({ error: "transaction_date, amount, platform_id and client_id are required" });
  }

  const sql = `UPDATE transactions SET transaction_date = ?, amount = ?, platform_id = ?, client_id = ?, invoice_id = ?, reference = ? WHERE id = ?`;
  db.query(sql, [transaction_date, amount, platform_id, client_id, invoice_id || null, reference || null, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Transaction updated" });
  });
});

// DELETE
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM transactions WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Transaction deleted" });
  });
});

module.exports = router;