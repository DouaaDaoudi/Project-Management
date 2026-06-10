export interface Task {
  id: string;
  project_id: string;
  title: string;
  description?: string;
  assigned_employee_id?: string;
  status: string;
  deadline?: string;
}
export interface Task {
  id: string;
  project_id: string;
  title: string;
  description?: string;
  status: string;
  assigned_to?: string;
  created_at: string;
}