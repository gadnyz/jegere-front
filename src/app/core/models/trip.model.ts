export interface Trip {
  id: number;
  departureSiteId: number;
  arrivalSiteId: number;
  busId: number;
  driverId: number;
  departureTime: string;
  arrivalTime: string;
  availableSeats: number;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
}
