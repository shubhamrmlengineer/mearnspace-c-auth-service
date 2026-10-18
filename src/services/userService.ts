import { Repository } from 'typeorm'
import { User } from '../entity/user'
import { UserData } from '../types'
import createHttpError from 'http-errors'

export class UserService {
    constructor(private userRepository: Repository<User>) {}

    async create(data: UserData) {
        const user = this.userRepository.create(data)
        try {
            return await this.userRepository.save(user)

            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (err) {
            const error = createHttpError(
                500,
                'failed to store the data in database',
            )
            throw error
        }
    }
}
