export interface Budget {
  id: string;
  project_id: string;
  initial_budget: number;
  spent_budget: number;
  remaining_budget: number;
}
export interface Budget {
  id: string;
  project_id: string;
  amount: number;
  spent: number;
  created_at: string;
}