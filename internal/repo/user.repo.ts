import { PrismaClient, User } from "@prisma/client";
import { IUserRepo } from "../interfaces/user.repo.interface.js";

export class UserRepo implements IUserRepo{
    constructor(private readonly prisma: PrismaClient){}

    async updateEmail(id: string, email: string): Promise<User>{
        return await this.prisma.user.update({
            where: { id },
            data: { email }
        })
    }

    async updatePhone(id: string, phone: string): Promise<User>{
        return await this.prisma.user.update({
            where: { id },
            data: { phone }
        })
    }

    async updatePassword(id: string, password: string): Promise<User>{
        return await this.prisma.user.update({
            where: { id },
            data: { password }
        })
    }
}
