const jwt = require("jsonwebtoken");

const authorize = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ msg: "No token" });

  jwt.verify(token, process.env.ACCESS_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ msg: "Token expired" });

    req.id = decoded.id;
    next();
  });
};

module.exports = authorize;
