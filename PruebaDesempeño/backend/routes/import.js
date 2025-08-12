// routers/import.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const importController = require("../controllers/importController");

const storage = multer.diskStorage({
  destination: "./uploads/",
  filename: (req, file, cb) => {
    cb(null, `data-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });

// POST /api/import/transactions
router.post("/transactions", upload.single("file"), importController.importTransactions);

module.exports = router;