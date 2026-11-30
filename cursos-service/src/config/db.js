require('dotenv').config();
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3308,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root123',
  database: process.env.DB_NAME || 'cursos_db',
  waitForConnections: true,
  connectionLimit: 10,
});

const initDb = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS cursos (
      id       INT AUTO_INCREMENT PRIMARY KEY,
      codigo   VARCHAR(20)  NOT NULL UNIQUE,
      nombre   VARCHAR(150) NOT NULL,
      creditos INT          NOT NULL,
      docente  VARCHAR(150) NOT NULL
    )
  `);
};

module.exports = { pool, initDb };
