// Spins up a local FTP server for testing the save/upload pipeline without
// touching the real Hostinger site. Not used in production.
import { FtpSrv } from 'ftp-srv'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..', '.dev-ftp-root')
fs.mkdirSync(root, { recursive: true })

const server = new FtpSrv({
  url: 'ftp://127.0.0.1:2121',
  pasv_url: '127.0.0.1',
  pasv_min: 3000,
  pasv_max: 3010,
})

server.on('login', ({ username, password }, resolve, reject) => {
  if (username === 'devuser' && password === 'devpass') {
    resolve({ root })
  } else {
    reject(new Error('Invalid credentials'))
  }
})

server.listen().then(() => {
  console.log(`Dev FTP server running at ftp://127.0.0.1:2121`)
  console.log(`Serving files from: ${root}`)
  console.log('Use FTP_HOST=127.0.0.1 FTP_USER=devuser FTP_PASSWORD=devpass FTP_SECURE=false')
})
