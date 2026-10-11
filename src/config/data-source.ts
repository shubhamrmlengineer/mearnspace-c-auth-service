import 'reflect-metadata'
import { DataSource } from 'typeorm'
import { User } from '../entity/user'
import { Config } from './index'

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: Config.DB_HOST,
    port: Config.DB_PORT,
    username: Config.DB_USERNAME,
    password: Config.DB_PASSWORD,
    database: Config.DB_NAME,

    entities: [User], // Register User explicitly

    synchronize: true, // Development only
    logging: true,
})
