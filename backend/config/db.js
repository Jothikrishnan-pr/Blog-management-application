const mysql = require('mysql2/promise');
require('dotenv').config();

// dateStrings keeps DATE columns as "YYYY-MM-DD" instead of JS Date objects
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  dateStrings: true,
});

module.exports = pool;
