require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
app.use(cors());

const ESTUDIANTES_URL = process.env.ESTUDIANTES_URL || 'http://localhost:3001';
const CURSOS_URL = process.env.CURSOS_URL || 'http://localhost:3002';
const PORT = process.env.PORT || 3000;

// No se usa express.json() aquí para no consumir el body antes de reenviarlo.
app.use(
  createProxyMiddleware({
    target: ESTUDIANTES_URL,
    changeOrigin: true,
    pathFilter: '/api/estudiantes',
    pathRewrite: { '^/api/estudiantes': '/estudiantes' },
  })
);

app.use(
  createProxyMiddleware({
    target: CURSOS_URL,
    changeOrigin: true,
    pathFilter: '/api/cursos',
    pathRewrite: { '^/api/cursos': '/cursos' },
  })
);

app.get('/', (req, res) =>
  res.json({
    gateway: 'Universidad Tecnológica XYZ',
    rutas: ['/api/estudiantes', '/api/cursos'],
  })
);

app.listen(PORT, () => console.log(`API Gateway en http://localhost:${PORT}`));
