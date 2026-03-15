import { User } from "../../src/prisma/client.js";

export interface IUserService{
    create(data: User): Promise<User>
}