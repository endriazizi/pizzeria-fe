export interface Booking {
  id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  date: string;
  time: string;
  people: number;
  table_name?: string;
}
