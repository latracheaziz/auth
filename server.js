const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const productRoutes = require("./routes/productRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());


// Review routes
app.use("/api/reviews", reviewRoutes);


// Products routes

app.use("/api/products", productRoutes);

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
