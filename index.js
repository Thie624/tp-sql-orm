const express = require('express');
const sequelize = require('./sequelize');
const User = require('./models/User');

const app = express();
const PORT = 3000;

// Initialisation Sequelize
sequelize.sync();

// ROUTE AVEC ORM (PLUS DE SQL BRUT)
app.get('/users', async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});

