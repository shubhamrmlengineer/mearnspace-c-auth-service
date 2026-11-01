import express from 'express'
import { AuthController } from '../controllers/AuthController'
import { UserService } from '../services/userService'
import { AppDataSource } from '../config/data-source'
import { User } from '../entity/user'
import logger from '../config/logger'
import { Request, Response, NextFunction } from 'express'
import registerValidator from '../validators/register-validator'
import { TokenService } from '../services/tokenService'
import { RefreshToken } from '../entity/RefreshToken'
import loginValidator from '../validators/login-validator'
import { CredentialService } from '../services/credentialService'
import authenticate from '../../middleware/authenticate'
import { AuthRequest } from '../types'
import validateRefreshToken from '../../middleware/validateRefreshToken'
import parsedRefreshToken from '../../middleware/parseRefreshToken'

const router = express.Router()

const userRepository = AppDataSource.getRepository(User)
const userService = new UserService(userRepository)
const refreshTokenRepository = AppDataSource.getRepository(RefreshToken)
const tokenService = new TokenService(refreshTokenRepository)
const credentialService = new CredentialService()
const authController = new AuthController(
    userService,
    logger,
    tokenService,
    credentialService,
)

router.post(
    '/register',
    registerValidator,
    (req: Request, res: Response, next: NextFunction) =>
        authController.register(req, res, next),
)

router.post(
    '/login',
    loginValidator,
    (req: Request, res: Response, next: NextFunction) =>
        authController.login(req, res, next),
)

// authenticate middleware used for accessing the protected route
// it will check the access token from the cookies
router.get('/self', authenticate, (req: Request, res: Response) =>
    authController.self(req as AuthRequest, res),
)

router.post(
    '/refresh',
    validateRefreshToken,
    (req: Request, res: Response, next: NextFunction) =>
        authController.refresh(req as AuthRequest, res, next),
)

router.post(
    '/logout',
    authenticate,
    parsedRefreshToken,
    (req: Request, res: Response, next: NextFunction) =>
        authController.logout(req as AuthRequest, res, next),
)

export default router
