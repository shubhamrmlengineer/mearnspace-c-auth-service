import 'dotenv/config'

interface AppConfig {
    PORT: number
}

export const Config: AppConfig = {
    PORT: Number(process.env.PORT) || 5500,
}
