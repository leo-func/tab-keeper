export interface Bill {
  id: string;
  name: string;
  created_at: string;
  closed_at: string | null;
  updated_at: string;
  total: number;
  prepaid_amount: number | null;
}