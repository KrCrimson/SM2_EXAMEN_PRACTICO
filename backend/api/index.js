const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

let conn = null;

async function connectDB() {
  if (!conn) {
    conn = await mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  }
  return conn;
}

const app = express();
app.use(cors());
app.use(express.json());

app.get('/login', (req, res) => {
  res.json({ message: 'Login endpoint funcionando en Vercel' });
});

module.exports = async (req, res) => {
  await connectDB();
  app(req, res);
};