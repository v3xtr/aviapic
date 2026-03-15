import { Cart, User } from "../../src/prisma/client.js";
import { TypeUserWithCarts } from "../types/type.user.with.carts.js";

export interface IUserRepo{
    create(data: User): Promise<User>
}