import { WalletMethod } from "../wallet-method";
import { PaymentMethod } from "../payment.types";
import { PaymentCreator } from "./payment-factory";


export class WalletFactory extends PaymentCreator {

    protected createMethod(): PaymentMethod {
        return new WalletMethod()
    }
}