// Capa de lógica de negocio (validaciones y reglas)
const repository = require('../repositories/estudianteRepository');
const AppError = require('../utils/AppError');

const CAMPOS = ['codigo', 'nombres', 'apellidos', 'correo', 'carrera'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validarId = (id) => {
  if (!/^\d+$/.test(String(id))) throw new AppError(400, 'ID inválido');
};

const validarDatos = (data) => {
  const errores = [];
  for (const campo of CAMPOS) {
    if (typeof data[campo] !== 'string' || data[campo].trim() === '') {
      errores.push(`El campo '${campo}' es obligatorio`);
    }
  }
  if (typeof data.correo === 'string' && data.correo.trim() !== '' && !EMAIL_RE.test(data.correo)) {
    errores.push("El campo 'correo' no tiene un formato válido");
  }
  if (errores.length) throw new AppError(400, 'Datos inválidos', errores);
};

const listar = () => repository.findAll();

const obtener = async (id) => {
  validarId(id);
  const estudiante = await repository.findById(id);
  if (!estudiante) throw new AppError(404, 'Estudiante no encontrado');
  return estudiante;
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
