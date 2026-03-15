import { Cart } from "../../src/prisma/client.js";
import { ICartRepo } from "../interfaces/cart.repo.interface.js";
import { TypeUserWithCarts } from "../types/type.user.with.carts.js";
import { ICartService } from "../interfaces/cart.service.interface.js";

export class CartService implements ICartService{
    constructor(private readonly cartRepo: ICartRepo){}

    async add(data: Cart): Promise<Cart>{
        return await this.cartRepo.add(data)
    }

    async get(id: string): Promise<TypeUserWithCarts | null>{
        return await this.cartRepo.get(id)
    }

    async update(data: Cart): Promise<Cart>{
        return await this.cartRepo.update(data)
    }

    async delete(id: string): Promise<void>{
        await this.cartRepo.delete(id)
    }
}