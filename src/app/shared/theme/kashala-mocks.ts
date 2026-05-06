import { DataTableColumn, ScheduleTicketGroup, StatCardData, TicketPreviewData } from './kashala-theme';

export const adminFleetSummary: StatCardData[] = [
  { title: 'Trajets actifs', value: '42', subtitle: '18 en transit', trend: '+4 ce matin', tone: 'success', icon: 'directions_bus' },
  { title: 'Tickets vendus', value: '8,420', subtitle: 'Semaine en cours', trend: '+5.4%', tone: 'paid', icon: 'sell' },
  { title: 'Occupation moyenne', value: '84.2%', subtitle: 'Toutes lignes', trend: '+3.1%', tone: 'success', icon: 'groups' },
  { title: 'Alertes maintenance', value: '5', subtitle: '2 critiques', trend: 'Suivi requis', tone: 'warning', icon: 'warning' }
];

export const receptionistStats: StatCardData[] = [
  { title: 'Tickets vendus', value: '142', subtitle: "Aujourd'hui", trend: '+12% vs hier', tone: 'success', icon: 'confirmation_number' },
  { title: 'Recettes', value: '4.2M FC', subtitle: 'Caisse du jour', trend: '+5.4%', tone: 'paid', icon: 'payments' },
  { title: 'Occupation', value: '88%', subtitle: 'Departs a venir', trend: '-2% vs moy.', tone: 'pending', icon: 'event_seat' },
  { title: 'Depart suivant', value: '14:30', subtitle: 'Lubumbashi -> Kolwezi', trend: '42/50 places', tone: 'neutral', icon: 'schedule' }
];

export const fleetTableColumns: DataTableColumn[] = [
  { key: 'id', label: 'ID Bus', type: 'code' },
  { key: 'driver', label: 'Chauffeur' },
  { key: 'route', label: 'Ligne' },
  { key: 'status', label: 'Statut', type: 'badge' },
  { key: 'eta', label: 'ETA', type: 'code', align: 'right' }
];

export const fleetTableRows = [
  { id: 'KS-8902', driver: 'Mubarak K.', route: 'Centre - Golf', status: 'active', eta: '14:25' },
  { id: 'KS-1143', driver: 'Sifa M.', route: 'Katuba - Kenya', status: 'active', eta: '14:10' },
  { id: 'KS-4452', driver: 'John D.', route: 'Kamalondo', status: 'pending', eta: '14:45' }
];

export const receptionistReservationColumns: DataTableColumn[] = [
  { key: 'passenger', label: 'Passager', type: 'avatar' },
  { key: 'destination', label: 'Destination' },
  { key: 'time', label: 'Heure' },
  { key: 'seat', label: 'Siege', type: 'code' },
  { key: 'status', label: 'Statut', type: 'badge' },
  { key: 'price', label: 'Prix', type: 'currency', align: 'right' }
];

export const receptionistReservationRows = [
  { passenger: 'Mutombo Kasongo', passengerInitials: 'MK', destination: 'Likasi', time: '15:00', seat: 'A-12', status: 'success', price: '25,000 CDF' },
  { passenger: 'Sarah Ngoie', passengerInitials: 'SN', destination: 'Kolwezi', time: '14:30', seat: 'B-04', status: 'success', price: '45,000 CDF' },
  { passenger: 'Jean Lukusa', passengerInitials: 'JL', destination: 'Kasumbalesa', time: '16:15', seat: 'C-08', status: 'pending', price: '15,000 CDF' }
];

export const latestReservations = [
  { passenger: 'Mutombo Kasongo', destination: 'Likasi', time: '15:00', seat: 'A-12', amount: '25,000 CDF' },
  { passenger: 'Sarah Ngoie', destination: 'Kolwezi', time: '14:30', seat: 'B-04', amount: '45,000 CDF' },
  { passenger: 'Jean Lukusa', destination: 'Kasumbalesa', time: '16:15', seat: 'C-08', amount: '15,000 CDF' }
];

export const destinations = ['Kolwezi', 'Likasi', 'Kasumbalesa', 'Pweto'];
export const schedules = ['06:00 - Rapide Express', '08:30 - Standard', '12:00 - Standard', '15:45 - Navette Soir'];

export const seatAvailability = [
  { destination: 'Kolwezi', schedule: '06:00 - Rapide Express', remaining: 18, capacity: 50, routeLabel: 'Lubumbashi -> Kolwezi', bus: 'VIP Luxury' },
  { destination: 'Kolwezi', schedule: '08:30 - Standard', remaining: 8, capacity: 50, routeLabel: 'Lubumbashi -> Kolwezi', bus: 'Standard Plus' },
  { destination: 'Likasi', schedule: '12:00 - Standard', remaining: 14, capacity: 32, routeLabel: 'Lubumbashi -> Likasi', bus: 'Toyota Coaster' },
  { destination: 'Kasumbalesa', schedule: '15:45 - Navette Soir', remaining: 5, capacity: 24, routeLabel: 'Lubumbashi -> Kasumbalesa', bus: 'Navette Express' }
];

export const ticketGroups: ScheduleTicketGroup[] = [
  {
    time: '08:30',
    route: 'Lubumbashi -> Kolwezi (Express)',
    countLabel: '42 passagers confirmes',
    rows: [
      { id: '#KT-9921', passenger: 'Mbuyi Kabongo', passengerInitials: 'MK', route: "L'shi - Kolwezi", time: '08:30', status: 'success' },
      { id: '#KT-9925', passenger: 'Jean-Pierre Kalala', passengerInitials: 'JK', route: "L'shi - Kolwezi", time: '08:30', status: 'pending' }
    ]
  },
  {
    time: '10:15',
    route: 'Lubumbashi -> Likasi',
    countLabel: '18 passagers confirmes',
    rows: [
      { id: '#KT-9930', passenger: 'Alice Sifa', passengerInitials: 'AS', route: "L'shi - Likasi", time: '10:15', status: 'paid' },
      { id: '#KT-9934', passenger: 'Therese Mutombo', passengerInitials: 'TM', route: "L'shi - Likasi", time: '10:15', status: 'cancelled' }
    ]
  }
];

export const ticketGroupColumns: DataTableColumn[] = [
  { key: 'id', label: 'Ticket ID', type: 'code' },
  { key: 'passenger', label: 'Passager', type: 'avatar' },
  { key: 'route', label: 'Trajet' },
  { key: 'time', label: 'Heure' },
  { key: 'status', label: 'Statut', type: 'badge' }
];

export const previewTicket: TicketPreviewData = {
  id: 'KT-98234-2024',
  issuedAt: '22 Mai 2024 - 14:30',
  passenger: 'JEAN-LUC MWAMBA',
  from: "L'SHI",
  to: 'MOKAMBO',
  seat: 'A-14 (Fenetre)',
  classLabel: 'Express',
  barcode: '2938475029384',
  total: '38,000 FC',
  footer: "Merci d'avoir choisi KASHALA Trans. Bon voyage.",
  lines: [
    { label: 'Tarif Standard', value: '40,000 FC' },
    { label: 'Remise Fidelite (5%)', value: '- 2,000 FC', tone: 'success' }
  ]
};

export const reservationAnalysisColumns: DataTableColumn[] = [
  { key: 'reference', label: 'Reference', type: 'code' },
  { key: 'passenger', label: 'Passager', type: 'avatar' },
  { key: 'bus', label: 'Bus' },
  { key: 'destination', label: 'Destination' },
  { key: 'day', label: 'Jour' },
  { key: 'schedule', label: 'Horaire' },
  { key: 'seat', label: 'Siege', type: 'code' },
  { key: 'status', label: 'Statut', type: 'badge' },
  { key: 'amount', label: 'Montant', type: 'currency', align: 'right' }
];

export const reservationAnalysisRows = [
  { reference: 'RSV-24001', passenger: 'Mutombo Kasongo', passengerInitials: 'MK', bus: 'BUS-LIK-011', destination: 'Likasi', day: 'Lundi', schedule: '15:00', seat: 'A-12', status: 'success', amount: '25,000 CDF' },
  { reference: 'RSV-24002', passenger: 'Sarah Ngoie', passengerInitials: 'SN', bus: 'BUS-KOL-045', destination: 'Kolwezi', day: 'Mardi', schedule: '14:30', seat: 'B-04', status: 'success', amount: '45,000 CDF' },
  { reference: 'RSV-24003', passenger: 'Jean Lukusa', passengerInitials: 'JL', bus: 'BUS-KSB-024', destination: 'Kasumbalesa', day: 'Mardi', schedule: '16:15', seat: 'C-08', status: 'pending', amount: '15,000 CDF' },
  { reference: 'RSV-24004', passenger: 'Therese Mutombo', passengerInitials: 'TM', bus: 'BUS-KOL-045', destination: 'Kolwezi', day: 'Mercredi', schedule: '08:30', seat: 'A-09', status: 'cancelled', amount: '45,000 CDF' },
  { reference: 'RSV-24005', passenger: 'Alice Sifa', passengerInitials: 'AS', bus: 'BUS-LIK-011', destination: 'Likasi', day: 'Mercredi', schedule: '12:00', seat: 'B-03', status: 'success', amount: '25,000 CDF' },
  { reference: 'RSV-24006', passenger: 'Patrick Ilunga', passengerInitials: 'PI', bus: 'BUS-KOL-045', destination: 'Kolwezi', day: 'Jeudi', schedule: '06:00', seat: 'A-02', status: 'pending', amount: '45,000 CDF' }
];

export const transactionColumns: DataTableColumn[] = [
  { key: 'receipt', label: 'Ticket / Achat', type: 'code' },
  { key: 'passenger', label: 'Passager', type: 'avatar' },
  { key: 'bus', label: 'Bus' },
  { key: 'destination', label: 'Destination' },
  { key: 'day', label: 'Jour' },
  { key: 'channel', label: 'Canal' },
  { key: 'method', label: 'Paiement' },
  { key: 'status', label: 'Statut', type: 'badge' },
  { key: 'amount', label: 'Montant', type: 'currency', align: 'right' }
];

export const transactionRows = [
  { receipt: 'TCK-9921', passenger: 'Mbuyi Kabongo', passengerInitials: 'MK', bus: 'BUS-KOL-045', destination: 'Kolwezi', day: 'Mardi', channel: 'Guichet', method: 'Cash', status: 'paid', amount: '40,000 CDF' },
  { receipt: 'TCK-9925', passenger: 'Jean-Pierre Kalala', passengerInitials: 'JK', bus: 'BUS-KOL-045', destination: 'Kolwezi', day: 'Mardi', channel: 'Agence', method: 'Mobile Money', status: 'success', amount: '40,000 CDF' },
  { receipt: 'TCK-9934', passenger: 'Therese Mutombo', passengerInitials: 'TM', bus: 'BUS-KOL-045', destination: 'Kolwezi', day: 'Mercredi', channel: 'Guichet', method: 'Cash', status: 'cancelled', amount: '40,000 CDF' },
  { receipt: 'TCK-9940', passenger: 'Alice Sifa', passengerInitials: 'AS', bus: 'BUS-LIK-011', destination: 'Likasi', day: 'Mercredi', channel: 'Web', method: 'Card', status: 'paid', amount: '25,000 CDF' },
  { receipt: 'TCK-9945', passenger: 'Patrick Ilunga', passengerInitials: 'PI', bus: 'BUS-KOL-045', destination: 'Kolwezi', day: 'Jeudi', channel: 'Guichet', method: 'Cash', status: 'pending', amount: '45,000 CDF' }
];
