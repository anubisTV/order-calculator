export type Delivery = 'pickup' | 'delivery';

export interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: Delivery;
  urgent: boolean;
}