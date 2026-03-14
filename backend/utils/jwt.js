const jwt = require('jsonwebtoken');

const signToken = (userId) => {
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN || '1d';
  if (!secret) throw new Error('JWT_SECRET missing');
  return jwt.sign({ sub: userId }, secret, { expiresIn });
};

const verifyToken = (token) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET missing');
  return jwt.verify(token, secret);
};

const cookieOptions = () => {
  const secure = process.env.COOKIE_SECURE === 'true';
  const domain = process.env.COOKIE_DOMAIN || undefined;
  return {
    httpOnly: true,
    secure,
    sameSite: secure ? 'none' : 'lax',
    domain,
    path: '/',
    maxAge: 24 * 60 * 60 * 1000
  };
};

module.exports = { signToken, verifyToken, cookieOptions };
