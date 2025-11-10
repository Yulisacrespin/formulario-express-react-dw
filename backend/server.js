const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({ 
    mensaje: 'API REST - Formulario Express + React',
    autor: 'Yulisa Gisela Crespin Moran',
    asignatura: 'Desarrollo Web',
    docente: 'MsC. Jaime Alberto Falquez Jaramillo',
    fecha: '09 de Noviembre de 2025',
    endpoints: {
      usuarios: {
        crear: 'POST /api/usuarios',
        listar: 'GET /api/usuarios',
        obtener: 'GET /api/usuarios/:id',
        actualizar: 'PUT /api/usuarios/:id',
        eliminar: 'DELETE /api/usuarios/:id'
      }
    }
  });
});

// Rutas de la API
app.use('/api', routes);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`👨‍💻 Autor: Yulisa Gisela Crespin Moran `);
  console.log(`📚 Asignatura: Desarrollo Web`);
  console.log(`👨‍🏫 Docente: MsC. Jaime Alberto Falquez Jaramillo`);
  console.log(`📅 Fecha: 09 de Noviembre de 2025`);
  console.log(`${'='.repeat(60)}\n`);
});