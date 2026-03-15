import { logger } from "../adapter/logger/logger.js";
import { Channel } from "amqplib";

const EXCHANGE = "user.events";

export class ProfileEvents {
    constructor(private readonly channel: Channel) {}

    async sendUpdateEvent(userId: string, changes: any): Promise<void> {
        await this.channel.assertExchange(EXCHANGE, "fanout", { durable: true });

        const message = {
            event: "user.updated",
            user: { id: userId },
            changes
        };

        this.channel.publish(EXCHANGE, "", Buffer.from(JSON.stringify(message)), {
            persistent: true,
            contentType: "application/json",
        });

        logger.info("Profile update event sent", { userId, changes });
    }
}
