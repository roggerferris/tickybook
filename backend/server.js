import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import multer from 'multer'
import rateLimit from 'express-rate-limit'
import { verifyLogin, issueToken, requireAuth } from './src/auth.js'
import { resolveJsonTarget, resolveImageTarget, uploadJson, uploadImage } from './src/ftp.js'

const app = express()

const allowedOrigins = (process.env.ALLOWED_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean)

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin/non-browser requests (no Origin header) and any
      // configured origin.
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true)
      callback(new Error('Not allowed by CORS'))
    },
  }),
)
app.use(express.json({ limit: '2mb' }))

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image uploads are allowed.'))
    }
    cb(null, true)
  },
})

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Try again later.' },
})

app.get('/api/health', (req, res) => {
  res.json({ ok: true })
})

app.post('/api/login', loginLimiter, async (req, res) => {
  const { username, password } = req.body || {}
  const ok = await verifyLogin(username, password)
  if (!ok) return res.status(401).json({ error: 'Incorrect username or password.' })
  res.json({ token: issueToken(username) })
})

app.post('/api/save-json', requireAuth, async (req, res) => {
  const { target, data } = req.body || {}
  const relPath = resolveJsonTarget(target)
  if (!relPath) return res.status(400).json({ error: 'Unknown save target.' })
  if (data === undefined) return res.status(400).json({ error: 'Missing data.' })

  try {
    await uploadJson(relPath, data)
    res.json({ ok: true })
  } catch (err) {
    console.error('[save-json] failed:', err)
    res.status(502).json({ error: 'Could not publish to the server. Please try again.' })
  }
})

app.post('/api/upload-image', requireAuth, upload.single('file'), async (req, res) => {
  const { folder, filename } = req.body || {}
  if (!req.file) return res.status(400).json({ error: 'No file uploaded.' })

  const relPath = resolveImageTarget(folder, filename)
  if (!relPath) return res.status(400).json({ error: 'Invalid folder or filename.' })

  try {
    await uploadImage(relPath, req.file.buffer)
    res.json({ ok: true, path: `/${relPath}` })
  } catch (err) {
    console.error('[upload-image] failed:', err)
    res.status(502).json({ error: 'Could not publish the image. Please try again.' })
  }
})

// Fallback error handler (e.g. multer file-type/size errors, CORS rejection)
app.use((err, req, res, next) => {
  console.error(err)
  res.status(400).json({ error: err.message || 'Request failed.' })
})

const port = process.env.PORT || 4000
app.listen(port, () => {
  console.log(`TickyBook admin API listening on port ${port}`)
})
