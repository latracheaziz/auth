const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) return res.status(401).json({ message: "Token introuvable" });

  try {
    const decoded = jwt.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET);
    req.user = decoded;  
    next();
  } catch (err) {
    res.status(403).json({ message: "Token invalid" });
  }
};

module.exports = verifyToken;
