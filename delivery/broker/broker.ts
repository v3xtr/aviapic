import { UserRepo } from "../../internal/repo/user.repo.js";
import { logger } from "../../internal/adapter/logger/logger.js";
import { Channel, ConsumeMessage } from "amqplib";
import { UserService } from "../../internal/service/user.service.js";
import { prisma } from "../../internal/adapter/prisma/prisma.js"
import { IUserRepo } from "../../internal/interfaces/user.repo.interface.js";
import { IUserService } from "../../internal/interfaces/user.service.js";
import { hashPassword } from "../../pkg/hash.js";

export type QueueConfig = {
    exchange: string;
    queue: string;
    retryQueue: string;
    dlq: string;
    retryLimit: number;
    retryTtl: number;
    serviceName: string;
}

export async function setupRabbitQueue(channel: Channel, config: QueueConfig): Promise<void> {
    await channel.assertExchange(config.exchange, "fanout", { durable: true });

    await channel.assertQueue(config.queue, {
        durable: true,
        arguments: {
            "x-dead-letter-exchange": "",
            "x-dead-letter-routing-key": config.retryQueue
        }
    });

    await channel.assertQueue(config.retryQueue, {
        durable: true,
        arguments: {
            "x-message-ttl": config.retryTtl,
            "x-dead-letter-exchange": "",
            "x-dead-letter-routing-key": config.queue
        }
    });

    await channel.assertQueue(config.dlq, { durable: true });
    await channel.bindQueue(config.queue, config.exchange, "");
    await channel.prefetch(1);

    logger.info(`${config.serviceName} Rabbit consumer started`);
}

export function createMessageHandler(config: QueueConfig) {
    const userRepo: IUserRepo = new UserRepo(prisma);
    const userService: IUserService = new UserService(userRepo);

    return async (channel: Channel, msg: ConsumeMessage | null): Promise<void> => {
        if (!msg) return;

        const retryCount = (msg.properties.headers?.["x-retry-count"] as number) ?? 0;
        const receivedAt = new Date().toISOString();

        try {
            const data = JSON.parse(msg.content.toString());

            logger.info(`${config.serviceName} message received`, {
                id: data.id,
                event: data.event,
                retryCount,
                receivedAt
            });

            if (data.event === "user.updated") {
                const updates: any = {};
                if (data.changes?.email) updates.email = data.changes.email;
                if (data.changes?.phone) updates.phone = data.changes.phone;
                if (data.changes?.password) {
                    updates.password = await hashPassword(data.changes.password);
                }
                
                if (Object.keys(updates).length > 0) {
                    if (updates.email) {
                        await userService.updateEmail(data.user.id, updates.email);
                    }
                    if (updates.phone) {
                        await userService.updatePhone(data.user.id, updates.phone);
                    }
                    if (updates.password) {
                        await userService.updatePassword(data.user.id, updates.password);
                    }
                    
                    logger.info(`Auth user updated`, { 
                        userId: data.user.id, 
                        changes: Object.keys(updates) 
                    });
                }
            } else {
                logger.warn(`Unknown event type: ${data.event}`);
            }

            channel.ack(msg);
            
            logger.info(`${config.serviceName} message processed`, {
                id: data.id,
                processedAt: new Date().toISOString()
            });

        } catch (error) {
            logger.error(`${config.serviceName} processing failed`, {
                error: error instanceof Error ? error.message : error,
                retryCount,
                receivedAt
            });

            if (retryCount >= config.retryLimit) {
                channel.sendToQueue(config.dlq, msg.content, {
                    persistent: true,
                    headers: {
                        ...msg.properties.headers,
                        "x-error": error instanceof Error ? error.message : "unknown"
                    }
                });
                channel.ack(msg);
                return;
            }

            channel.sendToQueue(config.retryQueue, msg.content, {
                persistent: true,
                headers: {
                    ...msg.properties.headers,
                    "x-retry-count": retryCount + 1
                }
            });

            channel.ack(msg);
        }
    };
}
