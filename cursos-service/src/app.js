const express = require('express');
const cors = require('cors');
const cursoRoutes = require('./routes/cursoRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.json({ servicio: 'cursos', estado: 'OK' }));
app.use('/cursos', cursoRoutes);

module.exports = app;
