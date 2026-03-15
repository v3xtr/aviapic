import { TypeAuthLoginSchema, TypeAuthRegisterSchema } from "../validation/validation.js";
import { RegisterResponseDTO } from "../../internal/domain/dto/auth/register.auth.dto.js";
import { LoginResponseDTO } from "../../internal/domain/dto/auth/login.auth.dto.js";

export interface IAuthService {
    register(data: TypeAuthRegisterSchema): Promise<RegisterResponseDTO>
    login(data: TypeAuthLoginSchema): Promise<LoginResponseDTO | null>
}