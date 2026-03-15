import { Cart } from "../../src/prisma/client.js"
import { TypeUserWithCarts } from "../types/type.user.with.carts.js"

export interface ICartService{
    add(data: Cart): Promise<Cart>
    get(id: string): Promise<TypeUserWithCarts | null>
    update(data: Cart): Promise<Cart>
    delete(id: string): Promise<void>
}