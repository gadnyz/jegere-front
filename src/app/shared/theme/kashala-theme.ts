export type BadgeTone =
  | 'success'
  | 'pending'
  | 'cancelled'
  | 'paid'
  | 'neutral'
  | 'active'
  | 'warning'
  | 'draft'
  | 'reserved'
  | 'boarded'
  | 'inactive'
  | 'scheduled'
  | 'completed';

export interface NavigationItem {
  label: string;
  icon: string;
  path?: string;
  children?: NavigationItem[];
}

export interface StatCardData {
  title: string;
  value: string;
  subtitle?: string;
  trend?: string;
  tone?: BadgeTone;
  icon: string;
}

export interface DataTableColumn {
  key: string;
  label: string;
  type?: 'text' | 'badge' | 'code' | 'currency' | 'avatar';
  align?: 'left' | 'right' | 'center';
}

export interface DataTableAction {
  key: string;
  label: string;
  icon: string;
  tone?: 'default' | 'danger';
}

export interface TicketPreviewLine {
  label: string;
  value: string;
  tone?: 'default' | 'success';
}

export interface TicketPreviewData {
  id: string;
  issuedAt: string;
  passenger: string;
  from: string;
  to: string;
  seat: string;
  classLabel: string;
  barcode: string;
  total: string;
  footer?: string;
  lines: TicketPreviewLine[];
}

export interface ScheduleTicketGroup {
  time: string;
  route: string;
  countLabel: string;
  rows: Array<Record<string, string>>;
}

export const KASHALA_NAVIGATION: NavigationItem[] = [
  { label: 'Dashboard', path: '/dashboard/admin', icon: 'dashboard' },
  { label: 'Reservation', path: '/reservations/new', icon: 'confirmation_number' },
  { label: 'Analyse', path: '/reservations/analysis', icon: 'analytics' },
  {
    label: 'Parametres',
    icon: 'settings',
    children: [
      { label: 'Trajets', path: '/trips', icon: 'route' },
      { label: 'Bus', path: '/fleet/buses', icon: 'directions_bus' },
      { label: 'Utilisateurs', path: '/users', icon: 'group' }
    ]
  }
];
