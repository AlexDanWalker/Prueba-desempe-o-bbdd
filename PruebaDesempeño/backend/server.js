const express = require("express");
const cors = require("cors");
const app = express();
const path = require("path");

const clientRouter = require("./routers/clients");
const platformRouter = require("./routers/platforms");
const transactionRouter = require("./routers/transactions");
const billRouter = require("./routers/bills");
const importRouter = require("./routers/import");
const reportsRouter = require("./routers/reports");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use("/api/clients", clientRouter);
app.use("/api/platforms", platformRouter);
app.use("/api/transactions", transactionRouter);
app.use("/api/bills", billRouter);
app.use("/api/import", importRouter); // CSV import
app.use("/api/reports", reportsRouter);

// Serve static frontend (optional)
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});