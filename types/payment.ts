export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  method: 'credit_card' | 'bank_transfer' | 'e_wallet' | 'qris';
  provider: string; // Midtrans, Xendit, etc
  status: 'pending' | 'success' | 'failed' | 'expired';
  paymentUrl?: string;
  transactionId?: string;
  paidAt?: string;
  expiredAt?: string;
}

export interface CreatePaymentRequest {
  bookingId: string;
  method: string;
}

export interface CreatePaymentResponse {
  success: boolean;
  data: Payment;
  message: string;
}
