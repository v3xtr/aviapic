import { hashPassword } from "../../pkg/hash.js";
import { IUserRepo } from "../interfaces/user.repo.interface.js";
import { IUserService } from "../interfaces/user.service.js";
import { User } from "@prisma/client";

export class UserService implements IUserService{
    constructor(private readonly userRepo: IUserRepo){  }

    async updateEmail(id: string, email: string): Promise<User>{
        return await this.userRepo.updateEmail(id, email)
    }

    async updatePhone(id: string, phone: string): Promise<User>{
        return await this.userRepo.updatePhone(id, phone)
    }

    async updatePassword(id: string, password: string): Promise<User>{
        const hashedPassword: string = await hashPassword(password)
        return await this.userRepo.updatePassword(id, hashedPassword)
    }
}
