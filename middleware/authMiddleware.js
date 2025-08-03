import jwt from 'jsonwebtoken';
const SECRET = 'yoursecret';

export const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log('Incoming Auth Header:', authHeader);

  if (!authHeader) {
    console.log('❌ No Authorization header found');
    return res.status(401).json({ error: 'Token missing' });
  }

  const token = authHeader.split(' ')[1];
  console.log('Extracted Token:', token);

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) {
      console.error('❌ JWT verification error:', err.message);
      return res.status(401).json({ error: 'Invalid token' });
    }

    console.log('✅ Token decoded:', decoded);
    req.user = decoded;
    next();
  });
};
