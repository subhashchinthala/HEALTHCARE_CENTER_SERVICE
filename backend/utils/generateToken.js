const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  const secret = process.env.JWT_SECRET || 'your_super_secret_jwt_key_here_change_in_production_12345';
  const expiresIn = process.env.JWT_EXPIRE || '30d';
  
  return jwt.sign({ id }, secret, {
    expiresIn,
  });
};

module.exports = generateToken;