import { Bus, Driver } from '../../core/models/fleet.model';
import { Trip } from '../../core/models/trip.model';
import { Role, User } from '../../core/models/user.model';
import { DataTableColumn } from './kashala-theme';

export interface DashboardKpi {
  label: string;
  value: string;
  icon: string;
}

export interface DashboardSiteCard {
  site: string;
  items: Array<{
    title: string;
    departure: string;
    occupancy: number;
    summary: string;
    tone: 'success' | 'pending';
  }>;
}

export interface ReservationTripOption {
  id: number;
  route: string;
  stop: string;
  date: string;
  schedule: string;
  busId: number;
  busLabel: string;
  remainingSeats: number;
  capacity: number;
  price: number;
}

export interface SeatPlanSeat {
  number: string;
  status: 'free' | 'reserved' | 'paid';
}

export interface ReservationActivity {
  passenger: string;
  route: string;
  time: string;
  amount: string;
}

export interface AnalysisRow extends Record<string, string> {
  destination: string;
  bus: string;
  day: string;
  status: string;
  amount: string;
}

export const siteOptions = [
  { id: 1, label: 'Lubumbashi - Centre' },
  { id: 2, label: 'Mokambo - Gare' },
  { id: 3, label: 'Kolwezi - Agence' },
  { id: 4, label: 'Likasi - Terminal' }
];

export const dashboardKpis: DashboardKpi[] = [
  { label: 'Reservations du jour', value: '12', icon: 'event_note' },
  { label: 'Tickets vendus', value: '45', icon: 'confirmation_number' },
  { label: 'Recettes cash', value: '1.8M FC', icon: 'payments' },
  { label: 'Places disponibles', value: '8', icon: 'event_seat' },
  { label: "Taux d'occupation", value: '85%', icon: 'analytics' },
  { label: 'Departs du jour', value: '4', icon: 'departure_board' }
];

export const dashboardReservationColumns: DataTableColumn[] = [
  { key: 'passenger', label: 'Passager', type: 'avatar' },
  { key: 'destination', label: 'Destination' },
  { key: 'time', label: 'Heure' },
  { key: 'status', label: 'Statut', type: 'badge' },
  { key: 'amount', label: 'Montant', type: 'currency', align: 'right' }
];

export const dashboardReservationRows = [
  {
    passenger: 'Jean-Marc Kalala',
    passengerInitials: 'JK',
    destination: 'Lubumbashi -> Mokambo',
    time: '08:30',
    status: 'paid',
    amount: '45,000 FC'
  },
  {
    passenger: 'Sarah Mutombo',
    passengerInitials: 'SM',
    destination: 'Lubumbashi -> Mokambo',
    time: '08:30',
    status: 'reserved',
    amount: '45,000 FC'
  },
  {
    passenger: 'Patient Ilunga',
    passengerInitials: 'PI',
    destination: 'Mokambo -> Lubumbashi',
    time: '10:00',
    status: 'paid',
    amount: '45,000 FC'
  },
  {
    passenger: 'Marie Chantal',
    passengerInitials: 'MC',
    destination: 'Lubumbashi -> Mokambo',
    time: '14:00',
    status: 'cancelled',
    amount: '0 FC'
  },
  {
    passenger: 'Blaise Kabulo',
    passengerInitials: 'BK',
    destination: 'Mokambo -> Lubumbashi',
    time: '16:00',
    status: 'reserved',
    amount: '45,000 FC'
  }
];

export const dashboardSiteBoards: DashboardSiteCard[] = [
  {
    site: 'Lubumbashi',
    items: [
      {
        title: 'Bus K-202 (Mokambo)',
        departure: 'Depart: 08:30',
        occupancy: 90,
        summary: '90% (27/30)',
        tone: 'success'
      },
      {
        title: 'Bus K-205 (Mokambo)',
        departure: 'Depart: 14:00',
        occupancy: 52,
        summary: 'En attente',
        tone: 'pending'
      }
    ]
  },
  {
    site: 'Mokambo',
    items: [
      {
        title: 'Bus K-108 (Lubumbashi)',
        departure: 'Depart: 10:00',
        occupancy: 60,
        summary: '60% (18/30)',
        tone: 'pending'
      },
      {
        title: 'Bus K-112 (Lubumbashi)',
        departure: 'Depart: 16:00',
        occupancy: 35,
        summary: 'Pre-enregistrement',
        tone: 'pending'
      }
    ]
  }
];

export const reservationTripOptions: ReservationTripOption[] = [
  {
    id: 1,
    route: 'Lubumbashi -> Mokambo',
    stop: 'Kasumbalesa',
    date: '2026-05-06',
    schedule: '08:30',
    busId: 101,
    busLabel: 'Bus 1 - Volvo B11R',
    remainingSeats: 17,
    capacity: 30,
    price: 40000
  },
  {
    id: 2,
    route: 'Mokambo -> Lubumbashi',
    stop: 'Mokambo Centre',
    date: '2026-05-06',
    schedule: '10:00',
    busId: 102,
    busLabel: 'Bus 2 - Toyota Coaster',
    remainingSeats: 9,
    capacity: 22,
    price: 45000
  },
  {
    id: 3,
    route: 'Lubumbashi -> Kolwezi',
    stop: 'Likasi',
    date: '2026-05-06',
    schedule: '14:00',
    busId: 103,
    busLabel: 'Bus 3 - Mercedes Sprinter',
    remainingSeats: 6,
    capacity: 18,
    price: 55000
  }
];

export const seatPlanTemplate: SeatPlanSeat[] = [
  { number: '01', status: 'free' },
  { number: '02', status: 'free' },
  { number: '03', status: 'free' },
  { number: '04', status: 'paid' },
  { number: '05', status: 'paid' },
  { number: '06', status: 'free' },
  { number: '07', status: 'reserved' },
  { number: '08', status: 'free' },
  { number: '09', status: 'free' },
  { number: '10', status: 'free' },
  { number: '11', status: 'free' },
  { number: '12', status: 'free' },
  { number: '13', status: 'free' },
  { number: '14', status: 'free' },
  { number: '15', status: 'free' },
  { number: '16', status: 'free' },
  { number: '17', status: 'free' }
];

export const reservationRecentActivity: ReservationActivity[] = [
  { passenger: 'Sarah Mutombo', route: 'Lubumbashi -> Mokambo', time: '08:30', amount: '45,000 FC' },
  { passenger: 'Patient Ilunga', route: 'Mokambo -> Lubumbashi', time: '10:00', amount: '45,000 FC' },
  { passenger: 'Blaise Kabulo', route: 'Mokambo -> Lubumbashi', time: '16:00', amount: '45,000 FC' }
];

export const analysisReservationColumns: DataTableColumn[] = [
  { key: 'reference', label: 'Reference', type: 'code' },
  { key: 'passenger', label: 'Passager', type: 'avatar' },
  { key: 'bus', label: 'Bus' },
  { key: 'destination', label: 'Destination' },
  { key: 'day', label: 'Jour' },
  { key: 'schedule', label: 'Horaire' },
  { key: 'status', label: 'Statut', type: 'badge' },
  { key: 'amount', label: 'Montant', type: 'currency', align: 'right' }
];

export const analysisTransactionColumns: DataTableColumn[] = [
  { key: 'receipt', label: 'Ticket', type: 'code' },
  { key: 'passenger', label: 'Passager', type: 'avatar' },
  { key: 'bus', label: 'Bus' },
  { key: 'destination', label: 'Destination' },
  { key: 'day', label: 'Jour' },
  { key: 'channel', label: 'Canal' },
  { key: 'status', label: 'Statut', type: 'badge' },
  { key: 'amount', label: 'Montant', type: 'currency', align: 'right' }
];

export const analysisReservationRows: AnalysisRow[] = [
  {
    reference: 'RSV-26001',
    passenger: 'Mutombo Kasongo',
    passengerInitials: 'MK',
    bus: 'BUS-LUB-101',
    destination: 'Mokambo',
    day: 'Lundi',
    schedule: '08:30',
    status: 'paid',
    amount: '45,000 FC'
  },
  {
    reference: 'RSV-26002',
    passenger: 'Sarah Ngoie',
    passengerInitials: 'SN',
    bus: 'BUS-LUB-101',
    destination: 'Mokambo',
    day: 'Lundi',
    schedule: '08:30',
    status: 'reserved',
    amount: '45,000 FC'
  },
  {
    reference: 'RSV-26003',
    passenger: 'Jean Lukusa',
    passengerInitials: 'JL',
    bus: 'BUS-MOK-204',
    destination: 'Lubumbashi',
    day: 'Mardi',
    schedule: '10:00',
    status: 'pending',
    amount: '45,000 FC'
  },
  {
    reference: 'RSV-26004',
    passenger: 'Therese Mutombo',
    passengerInitials: 'TM',
    bus: 'BUS-KOL-302',
    destination: 'Kolwezi',
    day: 'Mercredi',
    schedule: '14:00',
    status: 'cancelled',
    amount: '55,000 FC'
  },
  {
    reference: 'RSV-26005',
    passenger: 'Alice Sifa',
    passengerInitials: 'AS',
    bus: 'BUS-KOL-302',
    destination: 'Kolwezi',
    day: 'Mercredi',
    schedule: '14:00',
    status: 'paid',
    amount: '55,000 FC'
  }
];

export const analysisTransactionRows: AnalysisRow[] = [
  {
    receipt: 'TCK-26011',
    passenger: 'Mbuyi Kabongo',
    passengerInitials: 'MK',
    bus: 'BUS-LUB-101',
    destination: 'Mokambo',
    day: 'Lundi',
    channel: 'Guichet',
    status: 'paid',
    amount: '45,000 FC'
  },
  {
    receipt: 'TCK-26014',
    passenger: 'Jean-Pierre Kalala',
    passengerInitials: 'JK',
    bus: 'BUS-LUB-101',
    destination: 'Mokambo',
    day: 'Lundi',
    channel: 'Agence',
    status: 'paid',
    amount: '45,000 FC'
  },
  {
    receipt: 'TCK-26022',
    passenger: 'Patrick Ilunga',
    passengerInitials: 'PI',
    bus: 'BUS-MOK-204',
    destination: 'Lubumbashi',
    day: 'Mardi',
    channel: 'Guichet',
    status: 'pending',
    amount: '45,000 FC'
  },
  {
    receipt: 'TCK-26030',
    passenger: 'Alice Sifa',
    passengerInitials: 'AS',
    bus: 'BUS-KOL-302',
    destination: 'Kolwezi',
    day: 'Mercredi',
    channel: 'Web',
    status: 'paid',
    amount: '55,000 FC'
  },
  {
    receipt: 'TCK-26032',
    passenger: 'Therese Mutombo',
    passengerInitials: 'TM',
    bus: 'BUS-KOL-302',
    destination: 'Kolwezi',
    day: 'Mercredi',
    channel: 'Guichet',
    status: 'cancelled',
    amount: '55,000 FC'
  }
];

export const userRoleOptions: Role[] = ['ADMIN', 'MANAGER', 'AGENT', 'DRIVER'];

export const mockUsers: User[] = [
  {
    id: 1,
    firstName: 'Gloire',
    lastName: 'Kasongo',
    email: 'g.kasongo@kashala.test',
    phone: '+243810000001',
    role: 'ADMIN',
    active: true
  },
  {
    id: 2,
    firstName: 'Sarah',
    lastName: 'Muteba',
    email: 's.muteba@kashala.test',
    phone: '+243810000002',
    role: 'MANAGER',
    active: true
  },
  {
    id: 3,
    firstName: 'Blaise',
    lastName: 'Kabulo',
    email: 'b.kabulo@kashala.test',
    phone: '+243810000003',
    role: 'AGENT',
    active: true
  },
  {
    id: 4,
    firstName: 'Patrick',
    lastName: 'Ilunga',
    email: 'p.ilunga@kashala.test',
    phone: '+243810000004',
    role: 'DRIVER',
    active: false
  }
];

export const mockBuses: Bus[] = [
  { id: 101, plateNumber: 'BUS-LUB-101', capacity: 30, model: 'Volvo B11R', active: true },
  { id: 102, plateNumber: 'BUS-MOK-204', capacity: 22, model: 'Toyota Coaster', active: true },
  { id: 103, plateNumber: 'BUS-KOL-302', capacity: 18, model: 'Mercedes Sprinter', active: true },
  { id: 104, plateNumber: 'BUS-LIK-110', capacity: 14, model: 'Toyota Hiace', active: false }
];

export const mockDrivers: Driver[] = [
  { id: 11, firstName: 'Michel', lastName: 'Kanku', licenseNumber: 'DRV-1001', phone: '+243810010011', active: true },
  { id: 12, firstName: 'Jean', lastName: 'Mbuyi', licenseNumber: 'DRV-1002', phone: '+243810010012', active: true },
  { id: 13, firstName: 'Ruth', lastName: 'Kabeya', licenseNumber: 'DRV-1003', phone: '+243810010013', active: true }
];

export const mockTrips: Trip[] = [
  {
    id: 201,
    departureSiteId: 1,
    arrivalSiteId: 2,
    busId: 101,
    driverId: 11,
    departureTime: '2026-05-06T08:30',
    arrivalTime: '2026-05-06T11:30',
    availableSeats: 3,
    status: 'IN_PROGRESS'
  },
  {
    id: 202,
    departureSiteId: 2,
    arrivalSiteId: 1,
    busId: 102,
    driverId: 12,
    departureTime: '2026-05-06T10:00',
    arrivalTime: '2026-05-06T13:00',
    availableSeats: 9,
    status: 'SCHEDULED'
  },
  {
    id: 203,
    departureSiteId: 1,
    arrivalSiteId: 3,
    busId: 103,
    driverId: 13,
    departureTime: '2026-05-06T14:00',
    arrivalTime: '2026-05-06T20:15',
    availableSeats: 6,
    status: 'SCHEDULED'
  },
  {
    id: 204,
    departureSiteId: 4,
    arrivalSiteId: 1,
    busId: 104,
    driverId: 12,
    departureTime: '2026-05-05T16:00',
    arrivalTime: '2026-05-05T19:30',
    availableSeats: 14,
    status: 'COMPLETED'
  }
];
