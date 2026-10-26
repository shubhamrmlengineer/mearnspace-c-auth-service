import app from './app'
import { Config } from './config/index'
import logger from './config/logger'
import { AppDataSource } from './config/data-source'

const startServer = async () => {
    const PORT = Config.PORT

    try {
        await AppDataSource.initialize()
        logger.info('Database connected successfully.')
        app.listen(PORT, () => {
            logger.info('Server Listening on port', { port: PORT })
        })
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error('Error starting server:', error)
            logger.error('Error starting server:', error.message)
            setTimeout(() => {
                process.exit(1)
            }, 1000)
        }
    }
}

void startServer()
