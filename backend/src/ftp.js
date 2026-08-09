import { Client } from 'basic-ftp'
import { Readable } from 'node:stream'

const REMOTE_BASE_PATH = process.env.REMOTE_BASE_PATH || '/public_html'

// Logical JSON targets the frontend is allowed to write — never accept a
// raw filesystem path from the client, only one of these known keys.
const JSON_TARGETS = {
  tours: 'data/tours.json',
  offers: 'data/offers.json',
  config: 'data/config.json',
  fares: 'data/fares.json',
}

// Logical image folders the frontend is allowed to upload into.
const IMAGE_FOLDERS = new Set(['tours', 'offers', 'brand'])

const SAFE_FILENAME = /^[a-zA-Z0-9._-]+$/
const ALLOWED_IMAGE_EXT = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif'])

export function resolveJsonTarget(key) {
  const relPath = JSON_TARGETS[key]
  if (!relPath) return null
  return relPath
}

export function resolveImageTarget(folder, filename) {
  if (!IMAGE_FOLDERS.has(folder)) return null
  if (!SAFE_FILENAME.test(filename)) return null
  const ext = filename.split('.').pop()?.toLowerCase()
  if (!ext || !ALLOWED_IMAGE_EXT.has(ext)) return null
  return `assets/img/${folder}/${filename}`
}

async function withClient(fn) {
  const client = new Client(15000)
  try {
    await client.access({
      host: process.env.FTP_HOST,
      port: process.env.FTP_PORT ? Number(process.env.FTP_PORT) : 21,
      user: process.env.FTP_USER,
      password: process.env.FTP_PASSWORD,
      secure: process.env.FTP_SECURE === 'true',
    })
    return await fn(client)
  } finally {
    client.close()
  }
}

async function uploadBuffer(client, relPath, buffer) {
  const fullPath = `${REMOTE_BASE_PATH.replace(/\/$/, '')}/${relPath}`
  const dir = fullPath.slice(0, fullPath.lastIndexOf('/')) || '/'
  const filename = fullPath.slice(fullPath.lastIndexOf('/') + 1)
  await client.ensureDir(dir)
  await client.uploadFrom(Readable.from(buffer), filename)
}

export async function uploadJson(relPath, data) {
  const buffer = Buffer.from(JSON.stringify(data, null, 2), 'utf-8')
  await withClient((client) => uploadBuffer(client, relPath, buffer))
}

export async function uploadImage(relPath, buffer) {
  await withClient((client) => uploadBuffer(client, relPath, buffer))
}
