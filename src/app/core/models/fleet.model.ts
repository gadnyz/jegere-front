export interface Bus {
  id: number;
  plateNumber: string;
  capacity: number;
  model: string;
  active: boolean;
}

export interface Driver {
  id: number;
  firstName: string;
  lastName: string;
  licenseNumber: string;
  phone?: string;
  active: boolean;
}
