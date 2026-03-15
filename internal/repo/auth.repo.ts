import { PrismaClient, User } from "@prisma/client";
import { IAuthRepo } from "../interfaces/auth.repo.interface.js";
import { TypeAuthRegisterSchema } from "../validation/validation.js";

export class AuthRepo implements IAuthRepo {
    constructor(private readonly prisma: PrismaClient) { }

    async create(data: TypeAuthRegisterSchema): Promise<User>{
        return await this.prisma.user.create({ data });
    }

    async findUser(email: string): Promise<User | null>{
        return await this.prisma.user.findFirst({
            where: { email },
        });
    }
}
