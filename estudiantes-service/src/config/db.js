require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3307,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root123',
  database: process.env.DB_NAME || 'estudiantes_db',
  waitForConnections: true,
  connectionLimit: 10,
});

const initDb = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS estudiantes (
      id        INT AUTO_INCREMENT PRIMARY KEY,
      codigo    VARCHAR(20)  NOT NULL UNIQUE,
      nombres   VARCHAR(100) NOT NULL,
      apellidos VARCHAR(100) NOT NULL,
      correo    VARCHAR(150) NOT NULL UNIQUE,
      carrera   VARCHAR(100) NOT NULL
    )
  `);
};

module.exports = { pool, initDb };
