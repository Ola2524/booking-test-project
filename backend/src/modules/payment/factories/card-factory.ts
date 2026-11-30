import { CardMethod } from "../card-method";
import { PaymentMethod } from "../payment.types";
import { PaymentCreator } from "./payment-factory";


export class CardFactory extends PaymentCreator {

    protected createMethod(): PaymentMethod {
        return new CardMethod()
    }
}