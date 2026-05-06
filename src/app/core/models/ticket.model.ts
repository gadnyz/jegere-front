export interface Ticket {
  id: number;
  reservationId: number;
  reference: string;
  issuedAt: string;
  status: 'VALID' | 'USED' | 'CANCELLED';
}
