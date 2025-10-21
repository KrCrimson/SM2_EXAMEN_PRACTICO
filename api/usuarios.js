const mongoose = require('mongoose');
// Importa tu modelo de usuario aquí

module.exports = async (req, res) => {
  if (req.method === 'GET') {
    // Lógica para obtener usuarios
    res.json({ message: 'Usuarios GET endpoint funcionando en Vercel' });
  } else if (req.method === 'POST') {
    // Lógica para crear usuario
    res.json({ message: 'Usuarios POST endpoint funcionando en Vercel' });
  } else {
    res.status(405).json({ error: 'Método no permitido' });
  }
};
