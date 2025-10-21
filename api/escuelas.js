const mongoose = require('mongoose');
// Importa tu modelo de escuela aquí

module.exports = async (req, res) => {
  if (req.method === 'GET') {
    // Lógica para obtener escuelas
    res.json({ message: 'Escuelas GET endpoint funcionando en Vercel' });
  } else {
    res.status(405).json({ error: 'Método no permitido' });
  }
};
