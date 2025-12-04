const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'API en ligne' });
});

// DB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log(" MongoDB connecté");
    app.listen(PORT, () => console.log(` Serveur sur ${PORT}`));
  })
  .catch(err => console.log(err));
