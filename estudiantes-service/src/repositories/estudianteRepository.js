// Capa de acceso a datos (solo SQL)
const { pool } = require('../config/db');

const findAll = async () => {
  const [rows] = await pool.query('SELECT * FROM estudiantes ORDER BY id');
  return rows;
};

const findById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM estudiantes WHERE id = ?', [id]);
  return rows[0] || null;
};

const create = async ({ codigo, nombres, apellidos, correo, carrera }) => {
  const [result] = await pool.query(
    'INSERT INTO estudiantes (codigo, nombres, apellidos, correo, carrera) VALUES (?, ?, ?, ?, ?)',
    [codigo, nombres, apellidos, correo, carrera]
  );
  return findById(result.insertId);
};

const update = async (id, { codigo, nombres, apellidos, correo, carrera }) => {
  await pool.query(
    'UPDATE estudiantes SET codigo = ?, nombres = ?, apellidos = ?, correo = ?, carrera = ? WHERE id = ?',
    [codigo, nombres, apellidos, correo, carrera, id]
  );
  return findById(id);
};

const remove = async (id) => {
  await pool.query('DELETE FROM estudiantes WHERE id = ?', [id]);
};

module.exports = { findAll, findById, create, update, remove };
