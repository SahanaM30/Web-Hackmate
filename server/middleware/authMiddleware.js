const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token = req.headers.authorization;

  if (token && token.startsWith('Bearer')) {
    token = token.split(' ')[1];
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; // payload: { userId }
      next();
    } catch {
      return res.status(401).json({ msg: 'Invalid token, not authorized' });
    }
  } else {
    return res.status(401).json({ msg: 'No token, not authorized' });
  }
};

module.exports = protect;
