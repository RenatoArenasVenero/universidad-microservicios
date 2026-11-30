require('dotenv').config();
const app = require('./app');
const { initDb } = require('./config/db');

const PORT = process.env.PORT || 3001;
const INTENTOS = 15;

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

// MySQL tarda unos segundos en arrancar la primera vez: se reintenta la conexión.
const iniciar = async () => {
  for (let i = 1; i <= INTENTOS; i++) {
    try {
      await initDb();
      app.listen(PORT, () => console.log(`Microservicio de Estudiantes en http://localhost:${PORT}`));
      return;
    } catch (err) {
      console.log(`Esperando a la base de datos (${i}/${INTENTOS}): ${err.code || err.message}`);
      await esperar(3000);
    }
  }
  console.error('No se pudo conectar a la base de datos. Revisa que el contenedor esté activo y el .env.');
  process.exit(1);
};

iniciar();
