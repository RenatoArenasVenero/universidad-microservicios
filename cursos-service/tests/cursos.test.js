jest.mock('../src/repositories/cursoRepository', () => ({
  findAll: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
}));
const request = require('supertest');
const repo = require('../src/repositories/cursoRepository');
const app = require('../src/app');

const curso = { codigo: 'INF101', nombre: 'Programación I', creditos: 4, docente: 'Dr. Ramírez' };

beforeEach(() => jest.resetAllMocks());

describe('Microservicio de Cursos', () => {
  test('GET /cursos lista cursos', async () => {
    repo.findAll.mockResolvedValue([{ id: 1, ...curso }]);
    const res = await request(app).get('/cursos');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  test('GET /cursos/:id devuelve un curso', async () => {
    repo.findById.mockResolvedValue({ id: 1, ...curso });
    const res = await request(app).get('/cursos/1');
    expect(res.status).toBe(200);
    expect(res.body.codigo).toBe('INF101');
  });

  test('GET /cursos/:id devuelve 404 si no existe', async () => {
    repo.findById.mockResolvedValue(null);
    const res = await request(app).get('/cursos/99');
    expect(res.status).toBe(404);
  });

  test('GET /cursos/abc devuelve 400', async () => {
    const res = await request(app).get('/cursos/abc');
    expect(res.status).toBe(400);
  });

  test('POST /cursos registra un curso', async () => {
    repo.create.mockResolvedValue({ id: 1, ...curso });
    const res = await request(app).post('/cursos').send(curso);
    expect(res.status).toBe(201);
    expect(res.body.id).toBe(1);
  });

  test('POST /cursos valida campos obligatorios', async () => {
    const res = await request(app).post('/cursos').send({ codigo: 'X' });
    expect(res.status).toBe(400);
  });

  test('POST /cursos valida créditos', async () => {
    const res = await request(app).post('/cursos').send({ ...curso, creditos: -2 });
    expect(res.status).toBe(400);
  });

  test('POST /cursos devuelve 409 si el código está duplicado', async () => {
    repo.create.mockRejectedValue({ code: 'ER_DUP_ENTRY' });
    const res = await request(app).post('/cursos').send(curso);
    expect(res.status).toBe(409);
  });

  test('PUT /cursos/:id actualiza', async () => {
    repo.findById.mockResolvedValue({ id: 1, ...curso });
    repo.update.mockResolvedValue({ id: 1, ...curso, creditos: 5 });
    const res = await request(app).put('/cursos/1').send({ ...curso, creditos: 5 });
    expect(res.status).toBe(200);
    expect(res.body.creditos).toBe(5);
  });

  test('PUT /cursos/:id devuelve 404 si no existe', async () => {
    repo.findById.mockResolvedValue(null);
    const res = await request(app).put('/cursos/99').send(curso);
    expect(res.status).toBe(404);
  });

  test('DELETE /cursos/:id elimina', async () => {
    repo.findById.mockResolvedValue({ id: 1, ...curso });
    repo.remove.mockResolvedValue();
    const res = await request(app).delete('/cursos/1');
    expect(res.status).toBe(200);
  });

  test('DELETE /cursos/:id devuelve 404 si no existe', async () => {
    repo.findById.mockResolvedValue(null);
    const res = await request(app).delete('/cursos/99');
    expect(res.status).toBe(404);
  });
});
