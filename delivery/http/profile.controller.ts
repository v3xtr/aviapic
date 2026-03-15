import { IProfileService } from "../../internal/interfaces/services/profile.service.interface.js";
import { IProfileController } from "../interfaces/profile.controller.interface.js";
import { Request, Response } from "express";
import { User } from '../../src/prisma/client.js'

export class ProfileController implements IProfileController {
    constructor(private readonly profileService: IProfileService) { }

    async get(req: Request, res: Response): Promise<Response> {
        const { id } = req.params;

        if (typeof id !== 'string' || id.length === 0) {
            return res.status(400).json({ error: 'Invalid ID' });
        }

        const user: User | null = await this.profileService.get(id);

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        return res.json({ user });
    }

    async changeEmail(req: Request, res: Response): Promise<Response>{
        const { id, email } = req.body

        await this.profileService.changeEmail(id, email)

        return res.json({ message: "Вы успешно обновили данные" })
    }

    async changePhone(req: Request, res: Response): Promise<Response>{
        const { id, phone } = req.body

        await this.profileService.changePhone(id, phone)

        return res.json({ message: "Вы успешно обновили данные" })
    }

    async changePassword(req: Request, res: Response): Promise<Response>{
        const { id, password } = req.body

        await this.profileService.changePassword(id, password)

        return res.json({ message: "Вы успешно обновили данные" })
    }
}
