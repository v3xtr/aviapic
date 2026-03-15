import { PrismaClient, User } from "../../src/prisma/client.js";
import { IUserRepo } from "../interfaces/repo/user.repo.interface.js";

export class UserRepo implements IUserRepo{
    constructor(private readonly prisma: PrismaClient){ }

    async create(data: User): Promise<User>{
        return this.prisma.user.create({ data })
    }

    async get(id: string): Promise<User | null>{
        return this.prisma.user.findFirst({ 
            where: { id }
         })
    }

    async changePhone(id: string, phone: string): Promise<User>{
        return await this.prisma.user.update({ 
            where: { id },
            data: { phone }
         })
    }

    async changeEmail(id: string, email: string): Promise<User>{ 
        return await this.prisma.user.update({ 
            where: { id },
            data: { email }
         })
    }

    async changePassword(id: string, password: string): Promise<User>{
        return await this.prisma.user.update({ 
            where: { id },
            data: { password }
         })
     }

}
