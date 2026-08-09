import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET
const ADMIN_USERNAME = process.env.ADMIN_USERNAME
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH

if (!JWT_SECRET || !ADMIN_USERNAME || !ADMIN_PASSWORD_HASH) {
  console.error(
    '[auth] Missing one of JWT_SECRET / ADMIN_USERNAME / ADMIN_PASSWORD_HASH env vars.',
  )
}

export async function verifyLogin(username, password) {
  if (typeof username !== 'string' || typeof password !== 'string') return false
  if (username !== ADMIN_USERNAME) return false
  return bcrypt.compare(password, ADMIN_PASSWORD_HASH || '')
}

export function issueToken(username) {
  return jwt.sign({ sub: username }, JWT_SECRET, { expiresIn: '12h' })
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || ''
  const [scheme, token] = header.split(' ')
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Missing or invalid Authorization header.' })
  }
  try {
    req.user = jwt.verify(token, JWT_SECRET)
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session. Please log in again.' })
  }
}
