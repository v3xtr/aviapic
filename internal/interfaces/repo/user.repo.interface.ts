import { User } from '../../../src/prisma/client.js'

export interface IUserRepo {
    create(data: User): Promise<User>
    get(id: string): Promise<User | null>
    changePhone(id: string, phone: string): Promise<User>
    changeEmail(id: string, email: string): Promise<User>
    changePassword(id: string, password: string): Promise<User>
}
