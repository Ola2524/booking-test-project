import type { PaymentMethod, PaymentResult } from "./payment.types"

export class CashMethod implements PaymentMethod {
    async pay(): Promise<PaymentResult> {
        return { status: "pending" }
    }
}