import { IPaymentService } from "payment-service/internal/interfaces/payment.service.interface.js";
import { IPaymentController } from "../interfaces/payment.controller.interface.js";
import { Request, Response } from "express";

export class PaymentController implements IPaymentController{
    constructor(private readonly paymentService: IPaymentService){  }

    async createPayment(req: Request, res: Response): Promise<Response>{
        try {
            const { quantity, value, description, email } = req.body
            await this.paymentService.createPayment(quantity, value, description, email)
            return res.json({ message: "" })
        } catch (error) {
            return res.status(500).json({ message: "" })
        }
    }

    async getPayment(req: Request, res: Response): Promise<Response>{
        try {
            const { id } = req.params

            if(typeof id !== "string"){
                console.warn("") //TODO: Заменить на logger
                return res.status(400).json({ message: "Неверные Данные" })
            }

            const result = await this.paymentService.getPayment(id)
            
            return res.json({ result })
        } catch (error) {
            return res.status(500).json({ message: "" })
        }
    }
}
