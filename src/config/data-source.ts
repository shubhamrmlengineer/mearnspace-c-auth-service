import 'reflect-metadata'
import { DataSource } from 'typeorm'
import { User } from '../entity/user'
import { Config } from '.'

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: Config.DB_HOST!,
    port: Number(Config.DB_PORT),
    username: Config.DB_USERNAME!,
    password: Config.DB_PASSWORD!,
    database: Config.DB_NAME!,
    // Disable synchronize in production
    synchronize: Config.NODE_ENV === 'production' ? false : true,
    logging: false,
    entities: [User],
    migrations: [],
    subscribers: [],
})
