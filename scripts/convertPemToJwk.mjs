import fs from 'fs'
import rsaPemToJwk from 'rsa-pem-to-jwk'

const privateKey = fs.readFileSync('./certs/private.pem')
// const publicKey = fs.readFileSync('./certs/public.pem')

const jwk = rsaPemToJwk(privateKey, { use: 'sig' }, 'public')
// const jwkPublic = rsaPemToJwk(publicKey, { use: 'sig' }, 'public')

console.log(JSON.stringify(jwk))
// console.log(jwkPublic)
