import { Request, Response } from "express"

export interface IProfileController { 
    get(req: Request, res: Response): Promise<Response>
    changeEmail(req: Request, res: Response): Promise<Response>
    changePhone(req: Request, res: Response): Promise<Response>
    changePassword(req: Request, res: Response): Promise<Response>
}
