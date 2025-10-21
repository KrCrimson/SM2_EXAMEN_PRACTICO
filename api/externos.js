const mongoose = require('mongoose');
// Importa tu modelo de externo aquí

module.exports = async (req, res) => {
  if (req.method === 'GET') {
    // Lógica para obtener externos
    res.json({ message: 'Externos GET endpoint funcionando en Vercel' });
  } else {
    res.status(405).json({ error: 'Método no permitido' });
  }
};
