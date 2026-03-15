import { logger } from "../../internal/adapter/logger/logger.js";
import { ICartService } from "../../internal/interfaces/cart.service.interface.js";
import { ICartController } from "../interfaces/cart.controller.interface.js";
import { Request, Response } from "express";

export class CartController implements ICartController{
    constructor(private readonly cartService: ICartService){ }

    async add(req: Request, res: Response): Promise<Response>{
        try{
            const { data } = req.body

            const cart = await this.cartService.add(data)

            return res.json({ cart })
        }catch(error){
            logger.error(`[CartController error ${req.method.toUpperCase()}]: ${error}`)
            return res.status(500).json({ message: "Внутряняя ошибка сервера" })
        }
    }

    async get(req: Request, res: Response): Promise<Response>{
        try {
            const { id } = req.params

            if(typeof id !== "string"){
                logger.error(`[CartController badRequestError ${req.method.toUpperCase}]: id should be string`)
                return res.status(400).json({ message: "Неверные Данные" })
            }

            const userCart = await this.cartService.get(id)

            return res.json({ userCart })

        } catch (error) {
            logger.error(`[CartController error ${req.method.toUpperCase()}]: ${error}`)
            return res.status(500).json({ message: "Внутряняя ошибка сервера" })
        }
    }

    async update(req: Request, res: Response): Promise<Response>{
        try {
            const { data } = req.body

            const updatedCart = await this.cartService.update(data)

            return res.json({ updatedCart })

        } catch (error) {
            logger.error(`[CartController error ${req.method.toUpperCase()}]: ${error}`)
            return res.status(500).json({ message: "Внутряняя ошибка сервера" })
        }
    }

    async delete(req: Request, res: Response): Promise<Response>{
        try {
            const { id } = req.params

            if(typeof id !== "string"){
                logger.error(`[CartController badRequestError ${req.method.toUpperCase}]: id should be string`)
                return res.status(400).send({ message: "Неверные Данные" })
            }

            await this.cartService.delete(id)

            return res.json({ message: "Товар был успешно удален" })
        } catch (error) {
            logger.error(`[CartController error ${req.method.toUpperCase()}]: ${error}`)
            return res.status(500).json({ message: "Внутряняя ошибка сервера" })
        }
    }
}