export interface Payment {
  id: number;
  reservationId: number;
  amount: number;
  currency: string;
  method: 'CASH' | 'CARD' | 'MOBILE_MONEY' | 'BANK_TRANSFER';
  status: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  paidAt?: string;
}
