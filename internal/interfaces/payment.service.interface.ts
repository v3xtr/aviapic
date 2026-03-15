export interface IPaymentService{
     createPayment(quantity: string, value: string, description: string, email: string): Promise<any>
     getPayment(paymentId: string): Promise<any>
}