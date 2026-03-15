import { User } from "@prisma/client"

export interface IUserService {
    updateEmail(id: string, email: string): Promise<User>
    updatePhone(id: string, phone: string): Promise<User>
    updatePassword(id: string, password: string): Promise<User>
}
