// Capa de acceso a datos (solo SQL)
const { pool } = require('../config/db');

const findAll = async () => {
  const [rows] = await pool.query('SELECT * FROM cursos ORDER BY id');
  return rows;
};

const findById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM cursos WHERE id = ?', [id]);
  return rows[0] || null;
};

const create = async ({ codigo, nombre, creditos, docente }) => {
  const [result] = await pool.query(
    'INSERT INTO cursos (codigo, nombre, creditos, docente) VALUES (?, ?, ?, ?)',
    [codigo, nombre, creditos, docente]
  );
  return findById(result.insertId);
};

const update = async (id, { codigo, nombre, creditos, docente }) => {
  await pool.query(
    'UPDATE cursos SET codigo = ?, nombre = ?, creditos = ?, docente = ? WHERE id = ?',
    [codigo, nombre, creditos, docente, id]
  );
  return findById(id);
};

const remove = async (id) => {
  await pool.query('DELETE FROM cursos WHERE id = ?', [id]);
};

module.exports = { findAll, findById, create, update, remove };
