import { Repository } from 'typeorm'
import { User } from '../entity/user'
import { UserData } from '../types'
import createHttpError from 'http-errors'
import bcrypt from 'bcrypt'

export class UserService {
    constructor(private userRepository: Repository<User>) {}

    async create({ firstName, lastName, email, password, role }: UserData) {
        const user = await this.userRepository.findOne({
            where: { email: email },
        })
        if (user) {
            const err = createHttpError(400, 'Email is already exists')
            throw err
        }

        // Hash the password
        const saultRound = 10
        const hashedPassword = await bcrypt.hash(password, saultRound)

        try {
            return await this.userRepository.save({
                firstName,
                lastName,
                email,
                password: hashedPassword,
                role,
            })

            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (err) {
            const error = createHttpError(
                500,
                'failed to store the data in database',
            )
            throw error
        }
    }

    async findByEmail(email: string) {
        return await this.userRepository.findOne({
            where: { email: email },
        })
    }

    async findById(id: number) {
        return await this.userRepository.findOne({
            where: { id: id },
        })
    }
}
