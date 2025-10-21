const mongoose = require('mongoose');
// Importa tu modelo de alumno aquí

module.exports = async (req, res) => {
  if (req.method === 'GET') {
    // Lógica para obtener alumnos
    res.json({ message: 'Alumnos GET endpoint funcionando en Vercel' });
  } else {
    res.status(405).json({ error: 'Método no permitido' });
  }
};
