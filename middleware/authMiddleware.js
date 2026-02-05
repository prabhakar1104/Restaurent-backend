const jwt = require('jsonwebtoken');

const protectAdmin = (req, res, next) => {
  let token = req.headers.authorization;

  if (token && token.startsWith("Bearer")) {
    try {
      token = token.split(" ")[1]; // Get the actual token string
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      req.admin = decoded;
      next(); // Move to the next function (the controller)
    } catch (error) {
      res.status(401).json({ message: "Token failed, unauthorized" });
    }
  } else {
    res.status(401).json({ message: "No token, access denied" });
  }
};

module.exports = { protectAdmin };