import { Request, Response } from "express";

export interface IAuthController {
    register(req: Request, res: Response): Promise<Response | any>
    login(req: Request, res: Response): Promise<Response | any>
}