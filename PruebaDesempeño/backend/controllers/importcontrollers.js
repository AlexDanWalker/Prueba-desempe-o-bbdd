// controllers/importController.js
const fs = require("fs");
const csv = require("csv-parser");
const db = require("../config/db");
const path = require("path");

exports.importTransactions = (req, res) => {
  if (!req.file) return res.status(400).json({ error: "CSV file is required (form field: file)" });

  const filePath = req.file.path;
  const rows = [];

  fs.createReadStream(filePath)
    .pipe(csv())
    .on("data", (data) => {
      rows.push(data);
    })
    .on("end", () => {
      if (rows.length === 0) {
        cleanup();
        return res.status(400).json({ error: "CSV is empty or invalid" });
      }

      // expected headers: transaction_date,amount,platform_id,client_id,invoice_id,reference
      const expected = ["transaction_date", "amount", "platform_id", "client_id"];
      const first = rows[0];
      for (const e of expected) {
        if (!(e in first)) {
          cleanup();
          return res.status(400).json({ error: `CSV missing required column: ${e}` });
        }
      }

      db.beginTransaction((err) => {
        if (err) {
          cleanup();
          return res.status(500).json({ error: err.message });
        }

        const insertPromises = rows.map((row) => {
          return new Promise((resolve, reject) => {
            const sql = `INSERT INTO transactions (transaction_date, amount, platform_id, client_id, invoice_id, reference)
                         VALUES (?, ?, ?, ?, ?, ?)`;
            const params = [
              row.transaction_date,
              parseFloat(row.amount) || 0,
              row.platform_id || null,
              row.client_id || null,
              row.invoice_id || null,
              row.reference || null,
            ];
            db.query(sql, params, (err) => {
              if (err) return reject(err);
              resolve();
            });
          });
        });

        Promise.all(insertPromises)
          .then(() => {
            db.commit((err) => {
              if (err) {
                return db.rollback(() => {
                  cleanup();
                  res.status(500).json({ error: err.message });
                });
              }
              cleanup();
              res.json({ message: "CSV imported successfully", rows: rows.length });
            });
          })
          .catch((error) => {
            db.rollback(() => {
              cleanup();
              res.status(500).json({ error: error.message });
            });
          });
      });
    })
    .on("error", (err) => {
      cleanup();
      res.status(500).json({ error: err.message });
    });

  function cleanup() {
    // remove uploaded file
    fs.unlink(filePath, (err) => {
      if (err) console.warn("Could not delete uploaded CSV:", err.message);
    });
  }
};