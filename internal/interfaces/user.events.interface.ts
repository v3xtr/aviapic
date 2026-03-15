import { User } from "@prisma/client"

export interface IUserEvenets {
    sendToQueue(user: User): Promise<void>
}