// Capa de lógica de negocio (validaciones y reglas)
const repository = require('../repositories/cursoRepository');
const AppError = require('../utils/AppError');

const validarId = (id) => {
  if (!/^\d+$/.test(String(id))) throw new AppError(400, 'ID inválido');
};

const validarDatos = (data) => {
  const errores = [];
  for (const campo of ['codigo', 'nombre', 'docente']) {
    if (typeof data[campo] !== 'string' || data[campo].trim() === '') {
      errores.push(`El campo '${campo}' es obligatorio`);
    }
  }
  if (!Number.isInteger(data.creditos) || data.creditos <= 0) {
    errores.push("El campo 'creditos' debe ser un número entero mayor que 0");
  }
  if (errores.length) throw new AppError(400, 'Datos inválidos', errores);
};

const listar = () => repository.findAll();

const obtener = async (id) => {
  validarId(id);
  const curso = await repository.findById(id);
  if (!curso) throw new AppError(404, 'Curso no encontrado');
  return curso;
};

const registrar = async (data) => {
  validarDatos(data);
  return repository.create(data);
};

const actualizar = async (id, data) => {
  await obtener(id);
  validarDatos(data);
  return repository.update(id, data);
};

const eliminar = async (id) => {
  await obtener(id);
  await repository.remove(id);
};

module.exports = { listar, obtener, registrar, actualizar, eliminar };
