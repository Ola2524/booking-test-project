import type { PaymentInput, PaymentMethod, PaymentResult } from "../payment.types"

export abstract class PaymentCreator {
  protected abstract createMethod(): PaymentMethod;

  async processPayment(input: PaymentInput): Promise<PaymentResult> {
    const method = this.createMethod();
    return method.pay(input);
  }
}