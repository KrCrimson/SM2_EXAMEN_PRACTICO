const mongoose = require('mongoose');
// Importa tu modelo de usuario aquí

module.exports = async (req, res) => {
  if (req.method === 'POST') {
    // Lógica de login
    res.json({ message: 'Login POST endpoint funcionando en Vercel' });
  } else {
    res.status(405).json({ error: 'Método no permitido' });
  }
};
