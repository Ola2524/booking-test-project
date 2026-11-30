// 1) الحالات الممكنة لعملية الدفع
export type PaymentStatus = 'paid' | 'pending' | 'failed';

// 2) البيانات اللي أي طريقة دفع محتاجاها
export type PaymentInput = {
  bookingId: string; // بندفع لأنهي حجز؟
  amount: number; // بندفع كام؟
};

// 3) اللي بيرجع بعد محاولة الدفع
export type PaymentResult = {
  status: PaymentStatus;
};

// 4) العقد
export interface PaymentMethod {
  pay(input: PaymentInput): Promise<PaymentResult>;
}

export const paymentTypes = ['cash', 'wallet', 'card'] as const;
export type PaymentType = (typeof paymentTypes)[number];