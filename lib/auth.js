import jwt from 'jsonwebtoken';

export const COOKIE_NAME = process.env.COOKIE_NAME || 'token';
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

export function signToken(payload) { 
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token) { 
  try { 
    return jwt.verify(token, JWT_SECRET); 
  } catch { return null; } 
}

export function getUserFromHeaders(headers){
  const cookie = typeof headers.get === 'function' ? (headers.get('cookie') || '') : '';
  const m = cookie.match(new RegExp(`${COOKIE_NAME}=([^;]+)`));
  if (!m) return null;
  return verifyToken(m[1]);
}

export function cookieHeader(token){
  const base = `${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax`;
  return process.env.NODE_ENV === 'production' ? base + '; Secure' : base;
}
