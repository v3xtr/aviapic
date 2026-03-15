import { User } from "@prisma/client";
import { TypeAuthRegisterSchema } from "../validation/validation.js";

export interface IAuthRepo {
    create(data: TypeAuthRegisterSchema): Promise<User>
    findUser(email: string): Promise<User | null>
}