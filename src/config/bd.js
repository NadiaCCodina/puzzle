
// src/config/bd.js
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",        // tu usuario de MySQL
  password: "",        // tu contraseña (si tenés)
  database: "ghibli",  // ⚠️ el nombre de tu base de datos
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
