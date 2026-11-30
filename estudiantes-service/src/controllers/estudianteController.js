// Capa de presentación: recibe la petición HTTP y responde
const service = require('../services/estudianteService');
const AppError = require('../utils/AppError');

const manejarError = (err, res) => {
  if (err instanceof AppError) {
    const cuerpo = { mensaje: err.message };
    if (err.errores) cuerpo.errores = err.errores;
    return res.status(err.status).json(cuerpo);
  }
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ mensaje: 'Ya existe un estudiante con ese código o correo' });
  }
  console.error(err);
  return res.status(500).json({ mensaje: 'Error interno del servidor' });
};

const envolver = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (err) {
    manejarError(err, res);
  }
};

const listar = envolver(async (req, res) => res.json(await service.listar()));
const obtener = envolver(async (req, res) => res.json(await service.obtener(req.params.id)));
const registrar = envolver(async (req, res) => res.status(201).json(await service.registrar(req.body)));
const actualizar = envolver(async (req, res) =>
  res.json(await service.actualizar(req.params.id, req.body))
);
const eliminar = envolver(async (req, res) => {
  await service.eliminar(req.params.id);
  res.json({ mensaje: 'Estudiante eliminado correctamente' });
});

module.exports = { listar, obtener, registrar, actualizar, eliminar };
