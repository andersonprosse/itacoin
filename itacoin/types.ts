
export interface Transaction {
  id: string;
  from: string;
  to: string;
  amount: number;
  timestamp: string;
  status: 'Completed' | 'Pending' | 'Failed';
}

export interface Validator {
  name: string;
  logoUrl: string;
  uptime: number;
}
