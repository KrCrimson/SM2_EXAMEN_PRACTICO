const mongoose = require('mongoose');
// Importa tu modelo de visita aquí

module.exports = async (req, res) => {
  if (req.method === 'GET') {
    // Lógica para obtener visitas
    res.json({ message: 'Visitas GET endpoint funcionando en Vercel' });
  } else {
    res.status(405).json({ error: 'Método no permitido' });
  }
};
