import { CashFactory } from "./factories/cash-factory";
import { CardFactory } from "./factories/card-factory";
import { WalletFactory } from "./factories/wallet-factory";
import { PaymentInput, PaymentResult } from "./payment.types";
import { PaymentCreator } from "./factories/payment-factory";
import { PaymentType } from './payment.types';

// بتاخد اختيار العميل وترجع الـ creator المناسب
function getCreator(type: PaymentType): PaymentCreator {
  switch (type) {
    case 'card': return new CardFactory();
    case 'cash': return new CashFactory();
    case 'wallet': return new WalletFactory();
  }
}

export function processPayment(type: PaymentType, input: PaymentInput): Promise<PaymentResult> {
  const creator = getCreator(type);
  return creator.processPayment(input);
}