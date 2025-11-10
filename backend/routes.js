const express = require('express');
const router = express.Router();
const pool = require('./db');

// CREATE - Crear un nuevo usuario
router.post('/usuarios', async (req, res) => {
  try {
    const { nombre, email, edad, telefono, direccion } = req.body;
    
    const result = await pool.query(
      'INSERT INTO usuarios (nombre, email, edad, telefono, direccion) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [nombre, email, edad, telefono, direccion]
    );
    
    res.status(201).json({
      mensaje: 'Usuario creado exitosamente',
      usuario: result.rows[0]
    });
  } catch (error) {
    console.error('Error al crear usuario:', error);
    res.status(500).json({ error: 'Error al crear usuario', detalle: error.message });
  }
});

// READ - Obtener todos los usuarios
router.get('/usuarios', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM usuarios ORDER BY id DESC');
    res.json({
      total: result.rows.length,
      usuarios: result.rows
    });
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
});

// READ - Obtener un usuario por ID
router.get('/usuarios/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM usuarios WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    res.status(500).json({ error: 'Error al obtener usuario' });
  }
});

// UPDATE - Actualizar un usuario
router.put('/usuarios/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, edad, telefono, direccion } = req.body;
    
    const result = await pool.query(
      'UPDATE usuarios SET nombre = $1, email = $2, edad = $3, telefono = $4, direccion = $5 WHERE id = $6 RETURNING *',
      [nombre, email, edad, telefono, direccion, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    
    res.json({
      mensaje: 'Usuario actualizado exitosamente',
      usuario: result.rows[0]
    });
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({ error: 'Error al actualizar usuario', detalle: error.message });
  }
});

// DELETE - Eliminar un usuario
router.delete('/usuarios/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM usuarios WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    
    res.json({
      mensaje: 'Usuario eliminado exitosamente',
      usuario: result.rows[0]
    });
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    res.status(500).json({ error: 'Error al eliminar usuario' });
  }
});

module.exports = router;