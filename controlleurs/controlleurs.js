const User = require('../modeles/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ---------------------------
// REGISTER
// ---------------------------
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Vérifier si email existe déjà
    const emailExist = await User.findOne({ email });
    if (emailExist) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer utilisateur
    const newUser = new User({
      username,
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.json({ message: "Utilisateur créé avec succès", user: newUser });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Vérifier si utilisateur existe
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Email introuvable" });

    // Vérifier mot de passe
    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return res.status(400).json({ message: "Mot de passe incorrect" });

    // Générer TOKEN
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Connexion réussie",
      token,
      user
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.updateUser = async (req, res) => {
  try {
    const userId = req.user.id; 
    const { username, email, password } = req.body;

    const updateData = {};

    if (username) updateData.username = username;
    if (email) updateData.email = email;

    // Si l'utilisateur veut changer mot de passe
    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      updateData.password = hashed;
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true }
    );

    res.json({
      message: "Profil mis à jour",
      user: updatedUser
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
