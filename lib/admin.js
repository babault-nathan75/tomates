import { getUserFromHeaders, COOKIE_NAME, verifyToken } from './auth';

function _getUserAny(reqOrHeaders) {
  const headers = reqOrHeaders && typeof reqOrHeaders.get === 'function'
    ? reqOrHeaders
    : (reqOrHeaders?.headers || null);
  const fromHdr = headers ? getUserFromHeaders(headers) : null;
  if (fromHdr) return fromHdr;

  try {
    const { cookies } = require('next/headers');
    const t = cookies().get(COOKIE_NAME)?.value;
    if (t) return verifyToken(t);
  } catch (_) {}

  return null;
}

function requireAuth(reqOrHeaders) {
  const me = _getUserAny(reqOrHeaders);
  if (!me) {
    const e = new Error('Unauthorized');
    e.status = 401;
    throw e;
  }
  return me;
}

function requireAdmin(reqOrHeaders) {
  const me = requireAuth(reqOrHeaders);
  if (me.role !== 'admin') {
    const e = new Error('Forbidden');
    e.status = 403;
    throw e;
  }
  return me;
}

export default { requireAuth, requireAdmin };
