const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

// Ejemplo de conexión a MongoDB (usa tu URI real)
mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });

// Ejemplo de endpoint
app.get('/login', (req, res) => {
  res.json({ message: 'Login endpoint funcionando en Vercel' });
});

// Puedes agregar aquí tus rutas reales

module.exports = app;