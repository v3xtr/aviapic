import { User } from "../../src/prisma/client.js";;
import { IUserRepo } from "../interfaces/user.repo.interface.js";
import { IUserService } from "../interfaces/user.service.interface.js";

export class UserService implements IUserService{
    constructor(private readonly userRepo: IUserRepo){}

    async create(data: User): Promise<User>{
        return await this.userRepo.create(data)
    }
}