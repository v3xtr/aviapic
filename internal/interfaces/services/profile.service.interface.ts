import { User } from '../../../src/prisma/client.js'

export interface IProfileService {
    create(data: User): Promise<User>
    get(id: string): Promise<User | null>
    changeEmail(id: string, email: string): Promise<User>
    changePhone(id: string, phone: string): Promise<User>
    changePassword(id: string, password: string): Promise<User>
}
