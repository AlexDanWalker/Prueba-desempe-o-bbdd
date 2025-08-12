// routers/reports.js
const express = require("express");
const router = express.Router();
const db = require("../config/db");

/**
 * 1) Total paid by each client
 * GET /api/reports/total-per-client
 */
router.get("/total-per-client", (req, res) => {
  const sql = `
    SELECT c.id AS client_id, c.name AS client_name, COALESCE(SUM(t.amount),0) AS total_paid
    FROM clients c
    LEFT JOIN transactions t ON c.id = t.client_id
    GROUP BY c.id, c.name
    ORDER BY total_paid DESC;
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

/**
 * 2) Invoices not fully paid, with client and transaction info
 * GET /api/reports/pending-invoices
 * This returns invoice info, client, and associated transactions (if any)
 */
router.get("/pending-invoices", (req, res) => {
  const sql = `
    SELECT i.id AS invoice_id, i.invoice_number, i.total_amount, i.status,
           c.id AS client_id, c.name AS client_name,
           t.id AS transaction_id, t.amount AS transaction_amount, t.transaction_date
    FROM invoices i
    JOIN clients c ON i.client_id = c.id
    LEFT JOIN transactions t ON i.id = t.invoice_id
    WHERE i.status <> 'Paid'
    ORDER BY i.issue_date DESC;
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

/**
 * 3) Transactions list by platform
 * GET /api/reports/transactions-by-platform?platform=Nequi
 */
router.get("/transactions-by-platform", (req, res) => {
  const platformName = req.query.platform;
  if (!platformName) return res.status(400).json({ error: "platform query parameter is required" });

  const sql = `
    SELECT p.name AS platform_name, t.id AS transaction_id, t.transaction_date, t.amount,
           c.id AS client_id, c.name AS client_name, i.id AS invoice_id, i.invoice_number
    FROM transactions t
    JOIN platforms p ON t.platform_id = p.id
    JOIN clients c ON t.client_id = c.id
    LEFT JOIN invoices i ON t.invoice_id = i.id
    WHERE p.name = ?
    ORDER BY t.transaction_date DESC;
  `;
  db.query(sql, [platformName], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

module.exports = router;