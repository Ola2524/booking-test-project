import type { PaymentInput, PaymentMethod, PaymentResult } from "./payment.types"

const MAX_TRANSACTION_BALANCE = 1000;

export class CardMethod implements PaymentMethod {
    async pay(input: PaymentInput): Promise<PaymentResult> {
        if (MAX_TRANSACTION_BALANCE < input.amount) {
            return { status: "failed" }
        }

        // await bankWithdrawal();

        return { status: "paid" }
    }
}