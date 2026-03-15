import { logger } from './internal/adapter/logger/logger.js'
import { BrokerConnection } from "./internal/adapter/rabbit/rabbit.js";
import { setupRabbitQueue, createMessageHandler } from './delivery/broker/broker.js'

export async function bootstrap() {
    try {
        const broker = new BrokerConnection()
        const channel = await broker.connect()
        
        const config: any = {
            exchange: "user.events",
            queue: "profile-service-queue",
            retryQueue: "profile-service-retry",
            dlq: "profile-service-dlq",
            retryLimit: 3,
            retryTtl: 5000,
            serviceName: "profile-service"
        }

        await setupRabbitQueue(channel, config)
        
        const handler = createMessageHandler(channel, config)
        await channel.consume(config.queue, (msg) => handler(channel, msg))

        logger.info("Profile-service брокер подключился и слушает очередь")

        process.on('SIGINT', async () => {
            logger.info('Closing RabbitMQ connection...')
            await broker.close()
            process.exit(0)
        })

    } catch (error) {
        logger.error(`Брокер упал с ошибкой ${error}`)
        process.exit(1)
    }
}
