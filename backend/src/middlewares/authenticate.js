const jwt = require('jsonwebtoken');
const { User } = require('../models');
const httpError = require('../httpError');

// Reads the JWT only from the httpOnly `token` cookie and puts the user in req.user.
const authenticate = async (req, res, next) => {
  let id;
  try {
    ({ id } = jwt.verify(req.cookies.token, process.env.JWT_SECRET));
  } catch {
    throw httpError(401, 'Not authorized');
  }
  req.user = await User.findById(id);
  if (!req.user) throw httpError(401, 'Not authorized');
  next();
};

module.exports = authenticate;
