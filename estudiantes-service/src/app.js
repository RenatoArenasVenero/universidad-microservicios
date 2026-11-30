const express = require('express');
const cors = require('cors');
const estudianteRoutes = require('./routes/estudianteRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.json({ servicio: 'estudiantes', estado: 'OK' }));
app.use('/estudiantes', estudianteRoutes);

module.exports = app;
