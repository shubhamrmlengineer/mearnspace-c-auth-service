import { expressjwt } from 'express-jwt'
import { Config } from '../src/config'
import { Request } from 'express'
import { AuthCookie, IrefreshTokenPayload } from '../src/types'
import { RefreshToken } from '../src/entity/RefreshToken'
import { AppDataSource } from '../src/config/data-source'
import logger from '../src/config/logger'

export default expressjwt({
    secret: Config.REFRESH_TOKEN_SECRET!,
    algorithms: ['HS256'],
    getToken: (req: Request) => {
        const { refreshToken } = req.cookies as AuthCookie
        return refreshToken
    },
    async isRevoked(request: Request, token) {
        try {
            const refreshTokenRepo = AppDataSource.getRepository(RefreshToken)
            const refreshToken = await refreshTokenRepo.findOne({
                where: {
                    id: Number((token?.payload as IrefreshTokenPayload)?.id),
                    user: {
                        id: Number(
                            (token?.payload as IrefreshTokenPayload)?.sub,
                        ),
                    },
                },
            })
            return refreshToken === null
        } catch {
            logger.error('Error while getting the refresh token:', {
                id: (token?.payload as IrefreshTokenPayload)?.id,
            })
            return true
        }
    },
})
