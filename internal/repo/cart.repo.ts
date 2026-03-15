import { Cart, PrismaClient } from "../../src/prisma/client.js";
import { ICartRepo } from "../interfaces/cart.repo.interface.js";
import { TypeUserWithCarts } from "../types/type.user.with.carts.js";

export class CartRepo implements ICartRepo{
    constructor(private readonly prisma: PrismaClient){}


    async add(data: Cart): Promise<Cart>{
        return await this.prisma.cart.create({ data })
    }

    async get(id: string): Promise<TypeUserWithCarts | null> {
      return await this.prisma.user.findUnique({
            where: { id },
            include: { carts: true }
        });
    }

    async update(data: Cart): Promise<Cart>{
        return await this.prisma.cart.update({
            where: { id: data.id },
            data
        })
    }

    async delete(id: string): Promise<void>{
        await this.prisma.cart.delete({ 
            where: { id }
         })
    }
}