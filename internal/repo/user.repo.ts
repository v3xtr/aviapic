import { Cart, PrismaClient, User } from "../../src/prisma/client.js";
import { IUserRepo } from "../interfaces/user.repo.interface.js";
import { TypeUserWithCarts } from "../types/type.user.with.carts.js";

export class UserRepo implements IUserRepo{
    constructor(private readonly prisma: PrismaClient){  }

    async create(data: User): Promise<User> {
        return this.prisma.user.create({ data })
    }

}