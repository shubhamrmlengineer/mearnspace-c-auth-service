import { config } from 'dotenv'

config()

const { PORT, NODE_ENV, DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD, DB_NAME } =
    process.env

export const Config = {
    PORT,
    NODE_ENV,
    DB_HOST: DB_HOST || 'localhost',
    DB_PORT: Number(DB_PORT || 5432),
    DB_USERNAME: DB_USERNAME || 'root',
    DB_PASSWORD: DB_PASSWORD || 'root',
    DB_NAME: DB_NAME || 'authdb',
}
