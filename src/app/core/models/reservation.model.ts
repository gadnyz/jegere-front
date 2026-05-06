export interface Reservation {
  id: number;
  tripId: number;
  customerId: number;
  seatCount: number;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  createdAt: string;
}
