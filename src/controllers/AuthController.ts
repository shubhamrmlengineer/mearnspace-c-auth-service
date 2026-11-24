import { NextFunction, Response } from 'express'
import { AuthRequest, RegisterUserRequest } from '../types'
import { Logger } from 'winston'
import { Roles } from '../constants'
import { validationResult } from 'express-validator'
import { JwtPayload } from 'jsonwebtoken'
import createHttpError from 'http-errors'
import { UserService } from '../services/UserService'
import { TokenService } from '../services/TokenService'
import { CredentialService } from '../services/CredentialService'

export class AuthController {
    constructor(
        private userService: UserService,
        private logger: Logger,
        private tokenService: TokenService,
        private credentialService: CredentialService,
    ) {}

    async register(
        req: RegisterUserRequest,
        res: Response,
        next: NextFunction,
    ) {
        // validation
        const result = validationResult(req)
        if (!result.isEmpty()) {
            return res.status(400).json({ errors: result.array() })
        }

        const { firstName, lastName, email, password, role } = req.body

        this.logger.debug('Registering user', { firstName, lastName, email })
        try {
            const user = await this.userService.create({
                firstName,
                lastName,
                email,
                password,
                role: role || Roles.CUSTOMER,
            })

            this.logger.info('User has been registered', { userId: user.id })

            const payload: JwtPayload = {
                sub: String(user?.id),
                role: user?.role,
            }
            const accessToken = this.tokenService.generateAccessToken(payload)

            // persist the refresh token
            const newRefreshToken =
                await this.tokenService.persistRefreshToken(user)

            const refreshToken = this.tokenService.generateRefreshToken({
                ...payload,
                id: String(newRefreshToken?.id),
            })

            res.cookie('accessToken', accessToken, {
                domain: 'localhost',
                sameSite: 'strict',
                maxAge: 1000 * 60 * 60, // 1 hour valid
                httpOnly: true,
            })

            res.cookie('refreshToken', refreshToken, {
                domain: 'localhost',
                sameSite: 'strict',
                maxAge: 1000 * 60 * 60 * 24 * 365, // 1 year valid
                httpOnly: true,
            })

            return res.status(201).json({ id: user?.id })
        } catch (err) {
            this.logger.error('Error in register', err)
            next(err)
            return
        }
    }

    async login(req: RegisterUserRequest, res: Response, next: NextFunction) {
        // validation
        const result = validationResult(req)
        if (!result.isEmpty()) {
            return res.status(400).json({ errors: result.array() })
        }

        const { email, password } = req.body

        this.logger.debug('Logging in user', { email })

        try {
            // check if username (email) exist in database
            const user = await this.userService.findByEmailWithPassword(email)
            if (!user) {
                const error = createHttpError(
                    400,
                    'Email or Password does not match',
                )
                next(error)
                return
            }

            // compare password
            const passwordMatch = await this.credentialService.comparePassword(
                password,
                user.password,
            )
            if (!passwordMatch) {
                const error = createHttpError(
                    400,
                    'Email or Password does not match',
                )
                next(error)
                return
            }

            // generate tokens
            const payload: JwtPayload = {
                sub: String(user?.id),
                role: user?.role,
            }
            const accessToken = this.tokenService.generateAccessToken(payload)

            // add tokens to cookies
            const newRefreshToken =
                await this.tokenService.persistRefreshToken(user)

            const refreshToken = this.tokenService.generateRefreshToken({
                ...payload,
                id: String(newRefreshToken?.id),
            })

            res.cookie('accessToken', accessToken, {
                domain: 'localhost',
                sameSite: 'strict',
                maxAge: 1000 * 60 * 60, // 1 hour valid
                httpOnly: true,
            })

            res.cookie('refreshToken', refreshToken, {
                domain: 'localhost',
                sameSite: 'strict',
                maxAge: 1000 * 60 * 60 * 24 * 365, // 1 year valid
                httpOnly: true,
            })

            this.logger.info('User logged in successfully', { id: user?.id })

            // return the response (id)
            return res.json({ id: user?.id })
        } catch (err) {
            this.logger.error('Error in register', err)
            next(err)
            return
        }
    }

    async self(req: AuthRequest, res: Response) {
        const user = await this.userService.findById(Number(req.auth.sub))
        res.json({ ...user, password: undefined })
    }

    async refresh(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            const payload: JwtPayload = {
                sub: req.auth.sub,
                role: req.auth.role,
            }

            const accessToken = this.tokenService.generateAccessToken(payload)
            const user = await this.userService.findById(Number(req.auth.sub))

            if (!user) {
                const error = createHttpError(400, 'User not found')
                next(error)
                return
            }

            // add tokens to cookies
            const newRefreshToken =
                await this.tokenService.persistRefreshToken(user)

            // delete old refresh token
            await this.tokenService.deleteRefreshToken(Number(req.auth.id))

            const refreshToken = this.tokenService.generateRefreshToken({
                ...payload,
                id: String(newRefreshToken?.id),
            })

            res.cookie('accessToken', accessToken, {
                domain: 'localhost',
                sameSite: 'strict',
                maxAge: 1000 * 60 * 60, // 1 hour valid
                httpOnly: true,
            })

            res.cookie('refreshToken', refreshToken, {
                domain: 'localhost',
                sameSite: 'strict',
                maxAge: 1000 * 60 * 60 * 24 * 365, // 1 year valid
                httpOnly: true,
            })

            return res.json({ id: user?.id })
        } catch (err) {
            next(err)
            return
        }
    }

    async logout(req: AuthRequest, res: Response, next: NextFunction) {
        try {
            // delete refresh token
            await this.tokenService.deleteRefreshToken(Number(req.auth.id))
            this.logger.info('User has been logged out', { id: req.auth.sub })

            // clear cookies
            res.clearCookie('accessToken')
            res.clearCookie('refreshToken')

            return res.json({ message: 'Logged out successfully' })
        } catch (err) {
            next(err)
            return
        }
    }
}
