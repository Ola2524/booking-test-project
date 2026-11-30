import type { PaymentInput, PaymentMethod, PaymentResult } from "./payment.types"

const userBalance = {
    userId: '#123',
    balance: 1000,
}

export class WalletMethod implements PaymentMethod {
    async pay(input: PaymentInput): Promise<PaymentResult> {
        if (userBalance.balance < input.amount) {
            return { status: "failed" }
        }

        userBalance.balance -= input.amount;
        return { status: "paid" }
    }
}