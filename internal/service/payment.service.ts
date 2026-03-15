import { IAmount, ICapturePayment, ICreatePayment, YooCheckout } from "@a2seven/yoo-checkout";
import { IPaymentService } from "../interfaces/payment.service.interface.js";
import { IPaymentRepo } from "../interfaces/payment.service.repo.interface.js";
import { v4 } from 'uuid'

export class PaymentService implements IPaymentService{
    constructor(
        private readonly paymentRepo: IPaymentRepo,
        private readonly yookassa: YooCheckout
    ){  }

    async createPayment(quantity: string, value: string, description: string, email: string): Promise<any>{

        const paymentData: ICreatePayment = {
            amount: {
                value,
                currency: "RUB"
            },
            description,
            receipt: {
                items: {
                    amount: {
                        value,
                        currency: "RUB"
                    }
                    quantity
                },
                email,
            },
            payment_method_data: {
                type: "sbp",
                "type": "bank_card"
            },
            
            confirmation: {
                type: "embedded"
            },
            capture: true,
        }

        const result = await this.yookassa.createPayment(data)
        return result
    }

    async getPayment(paymentId: string): Promise<any>{
        const result = await this.yookassa.getPayment(paymentId)
        return result
    }
     
}