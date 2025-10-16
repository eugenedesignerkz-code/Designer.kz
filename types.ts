export interface Service {
  id: string;
  name: string;
  description: string;
  price: number; // Base price in RUB
  icon: React.FC<{ className?: string }>;
}

export type Currency = 'KZT' | 'RUB' | 'USD';

export interface Rates {
  [key: string]: number;
}
