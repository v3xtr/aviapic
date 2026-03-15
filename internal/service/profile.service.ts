import { hashPassword } from '../../pkg/hash.js';
import { User } from '../../src/prisma/client.js';
import { IUserRepo } from '../interfaces/repo/user.repo.interface.js';
import { ProfileEvents } from './profile.events.js'

export class ProfileService {
    constructor(
        private readonly userRepo: IUserRepo,
        private readonly profileEvents: ProfileEvents 
    ) {}
    
    async create(data: User): Promise<User>{
        return await this.userRepo.create(data)
    }

    async get(id: string): Promise<User | null>{
        return await this.userRepo.get(id)
    }

    async changeEmail(id: string, email: string): Promise<User> {
        const user = await this.userRepo.changeEmail(id, email);
        
        await this.profileEvents.sendUpdateEvent(id, { email });
        
        return user;
    }

    async changePhone(id: string, phone: string): Promise<User> {
        const user = await this.userRepo.changePhone(id, phone);
        await this.profileEvents.sendUpdateEvent(id, { phone });
        return user;
    }

    async changePassword(id: string, password: string): Promise<User> {
        const hashedPassword = await hashPassword(password);
        const user = await this.userRepo.changePassword(id, hashedPassword);
        await this.profileEvents.sendUpdateEvent(id, { password });
        return user;
    }
}
