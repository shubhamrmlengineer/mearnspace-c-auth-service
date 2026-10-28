import { expressjwt } from 'express-jwt'
import JwksClient from 'jwks-rsa'
import { Config } from '../src/config'
import { Request } from 'express'

export default expressjwt({
    secret: JwksClient.expressJwtSecret({
        jwksUri: Config.JWKS_URI!,
        cache: true,
        rateLimit: true,
    }),
    algorithms: ['RS256'],
    getToken(req: Request) {
        const authHeader = req.headers.authorization
        if (authHeader && authHeader.split(' ')[1] !== 'undefined') {
            const token = authHeader.split(' ')[1]
            if (token) {
                console.log('Token from header:', token)
                return token
            }
        }

        type AuthCookie = {
            accessToken: string
        }

        const { accessToken } = req.cookies as AuthCookie
        console.log('Token from cookie:', accessToken)
        return accessToken
    },
})
