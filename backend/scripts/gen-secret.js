import crypto from 'node:crypto'

console.log('\nAdd this to your environment as JWT_SECRET:\n')
console.log(crypto.randomBytes(48).toString('hex'))
console.log('')
