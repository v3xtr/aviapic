import { IAuthService } from "../interfaces/auth.service.interface.js";
import { IAuthRepo } from "../interfaces/auth.repo.interface.js";
import { logger } from "../adapter/logger/logger.js";
import { comparePassword, hashPassword } from "../../pkg/hash.js";
import { TypeAuthRegisterSchema } from "../validation/validation.js";
import { generateTokens } from "../../pkg/jwt.js";
import { RegisterResponseDTO } from "../domain/dto/auth/register.auth.dto.js";
import { SafeUserDTO } from "../domain/dto/user/safe.user.dto.js";
import { IUserEvenets } from "../interfaces/user.events.interface.js";
import { ApiError } from "../../pkg/api.error.js";
import { LoginResponseDTO } from "../../internal/domain/dto/auth/login.auth.dto.js";
import { User } from "@prisma/client";

export class AuthService implements IAuthService {
    constructor(
        private readonly authRepo: IAuthRepo,
        private readonly userEvents: IUserEvenets
    ){}

    async register(data: TypeAuthRegisterSchema): Promise<RegisterResponseDTO> {
        const userExists: User | null = await this.authRepo.findUser(data.email);

        if (userExists) {
            logger.error("Пользователь уже существует")
            throw new ApiError("Пользователь уже существует", 409);
        }

        const hashedPassword: string = await hashPassword(data.password);

        const user: User = await this.authRepo.create({
            email: data.email,
            phone: data.phone,
            password: hashedPassword,
        });


        await this.userEvents.sendToQueue(user);

        const safeUser: SafeUserDTO = {
            id: user.id,
            email: user.email,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        };

        return { user: safeUser };
    }

    async login(data: TypeAuthRegisterSchema): Promise<LoginResponseDTO | null> {
        const userExists: User | null = await this.authRepo.findUser(data.email);

        if (!userExists) {
            logger.error("Пользователь не существует")
            throw new ApiError("Неверные данные", 400);
        }

        const passwordMatches: boolean = await comparePassword(
            data.password,
            userExists.password
        );

        if (!passwordMatches) {
            logger.error("Неверный пароль")
            throw new ApiError("Неверные данные", 400);
        }

        const safeUser: SafeUserDTO = {
            id: userExists.id,
            email: userExists.email,
            createdAt: userExists.createdAt,
            updatedAt: userExists.updatedAt
        };

        return { user: safeUser };
    }
}
