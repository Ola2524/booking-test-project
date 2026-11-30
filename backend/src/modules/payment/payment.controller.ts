import type { Request, Response } from 'express';
import { z } from 'zod';
import { processPayment } from './payment.service';
import { paymentTypes } from './payment.types';

// شكل الـ body المقبول
const paymentSchema = z.object({
  type: z.enum(paymentTypes),
  bookingId: z.string(),
  amount: z.number().positive(), // رقم موجب بس
});

export async function createPayment(req: Request, res: Response) {
  const parsed = paymentSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid input' });
    return;
  }

  const { type, ...input } = parsed.data;
  const result = await processPayment(type, input);
  res.status(200).json(result);
}