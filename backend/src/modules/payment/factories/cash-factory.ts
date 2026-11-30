import { CashMethod } from "../cash-method";
import { PaymentMethod } from "../payment.types";
import { PaymentCreator } from "./payment-factory";


export class CashFactory extends PaymentCreator {

    protected createMethod(): PaymentMethod {
        return new CashMethod();
    }
}