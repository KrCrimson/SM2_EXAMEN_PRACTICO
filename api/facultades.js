const mongoose = require('mongoose');
// Importa tu modelo de facultad aquí

module.exports = async (req, res) => {
  if (req.method === 'GET') {
    // Lógica para obtener facultades
    res.json({ message: 'Facultades GET endpoint funcionando en Vercel' });
  } else {
    res.status(405).json({ error: 'Método no permitido' });
  }
};
