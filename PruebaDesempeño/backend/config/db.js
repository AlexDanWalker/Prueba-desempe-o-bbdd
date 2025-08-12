const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "Alucardxdx1",
  database: process.env.DB_NAME || "pd_daniel_ariza_clan",
  multipleStatements: false,
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection error:", err.message);
    process.exit(1);
  }
  console.log("Database connected:", db.config.database);
});

module.exports = db;