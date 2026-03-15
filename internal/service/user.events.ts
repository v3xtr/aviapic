import { logger } from "../adapter/logger/logger.js";
import { Channel } from "amqplib";
import { User } from "@prisma/client";
import { IUserEvenets } from "../interfaces/user.events.interface.js";

const EXCHANGE = "user.events";

export class UserEvents implements IUserEvenets {
    constructor(private readonly channel: Channel) {}

    async sendToQueue(user: User): Promise<void> {
        await this.channel.assertExchange(EXCHANGE, "fanout", { durable: true });

        const message = {
            event: "user.created",
            user: {
                id: user.id,
                email: user.email,
                phone: user.phone,
                password: user.password
            }
        };

        this.channel.publish(EXCHANGE, "", Buffer.from(JSON.stringify(message)), {
            persistent: true,
            contentType: "application/json",
        });

        logger.info("User event sent", { userId: user.id, event: "user.created" });
    }

    async sendUpdateEvent(userId: string, changes: any): Promise<void> {
        const message = {
            event: "user.updated",
            user: { id: userId },
            changes
        };

        this.channel.publish(EXCHANGE, "", Buffer.from(JSON.stringify(message)), {
            persistent: true,
            contentType: "application/json",
        });

        logger.info("User update event sent", { userId, changes });
    }
}
