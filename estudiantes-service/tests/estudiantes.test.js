jest.mock('../src/repositories/estudianteRepository', () => ({
  findAll: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
}));
const request = require('supertest');
const repo = require('../src/repositories/estudianteRepository');
const app = require('../src/app');

const estudiante = {
  codigo: 'U2024001',
  nombres: 'Ana',
  apellidos: 'Pérez',
  correo: 'ana@xyz.edu',
  carrera: 'Ingeniería de Sistemas',
};

beforeEach(() => jest.resetAllMocks());

describe('Microservicio de Estudiantes', () => {
  test('GET /estudiantes lista estudiantes', async () => {
    repo.findAll.mockResolvedValue([{ id: 1, ...estudiante }]);
    const res = await request(app).get('/estudiantes');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  test('GET /estudiantes/:id devuelve un estudiante', async () => {
    repo.findById.mockResolvedValue({ id: 1, ...estudiante });
    const res = await request(app).get('/estudiantes/1');
    expect(res.status).toBe(200);
    expect(res.body.codigo).toBe('U2024001');
  });

  test('GET /estudiantes/:id devuelve 404 si no existe', async () => {
    repo.findById.mockResolvedValue(null);
    const res = await request(app).get('/estudiantes/99');
    expect(res.status).toBe(404);
  });

  test('GET /estudiantes/abc devuelve 400', async () => {
    const res = await request(app).get('/estudiantes/abc');
    expect(res.status).toBe(400);
  });

  test('POST /estudiantes registra un estudiante', async () => {
    repo.create.mockResolvedValue({ id: 1, ...estudiante });
    const res = await request(app).post('/estudiantes').send(estudiante);
    expect(res.status).toBe(201);
    expect(res.body.id).toBe(1);
  });

  test('POST /estudiantes valida campos obligatorios', async () => {
    const res = await request(app).post('/estudiantes').send({ codigo: 'X' });
    expect(res.status).toBe(400);
    expect(res.body.errores.length).toBeGreaterThan(0);
  });

  test('POST /estudiantes valida el correo', async () => {
    const res = await request(app).post('/estudiantes').send({ ...estudiante, correo: 'malo' });
    expect(res.status).toBe(400);
  });

  test('POST /estudiantes devuelve 409 si está duplicado', async () => {
    repo.create.mockRejectedValue({ code: 'ER_DUP_ENTRY' });
    const res = await request(app).post('/estudiantes').send(estudiante);
    expect(res.status).toBe(409);
  });

  test('PUT /estudiantes/:id actualiza', async () => {
    repo.findById.mockResolvedValue({ id: 1, ...estudiante });
    repo.update.mockResolvedValue({ id: 1, ...estudiante, carrera: 'Derecho' });
    const res = await request(app).put('/estudiantes/1').send({ ...estudiante, carrera: 'Derecho' });
    expect(res.status).toBe(200);
    expect(res.body.carrera).toBe('Derecho');
  });

  test('PUT /estudiantes/:id devuelve 404 si no existe', async () => {
    repo.findById.mockResolvedValue(null);
    const res = await request(app).put('/estudiantes/99').send(estudiante);
    expect(res.status).toBe(404);
  });

  test('DELETE /estudiantes/:id elimina', async () => {
    repo.findById.mockResolvedValue({ id: 1, ...estudiante });
    repo.remove.mockResolvedValue();
    const res = await request(app).delete('/estudiantes/1');
    expect(res.status).toBe(200);
  });

  test('DELETE /estudiantes/:id devuelve 404 si no existe', async () => {
    repo.findById.mockResolvedValue(null);
    const res = await request(app).delete('/estudiantes/99');
    expect(res.status).toBe(404);
  });
});
