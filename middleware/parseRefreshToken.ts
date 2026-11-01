import { expressjwt } from 'express-jwt'
import { Config } from '../src/config'
import { Request } from 'express'
import { AuthCookie } from '../src/types'

export default expressjwt({
    secret: Config.REFRESH_TOKEN_SECRET!,
    algorithms: ['HS256'],
    getToken: (req: Request) => {
        const { refreshToken } = req.cookies as AuthCookie
        return refreshToken
    },
})
