import type { Budget } from "./budget";

export interface Project {
  id: string;
  name: string;
  description?: string;
  status: string;
  manager_id: string;
  start_date?: string;
  deadline?: string;
}

export interface ProjectDetails extends Project {
  tasks_count: number;
  team_members: number;
  budget?: Budget | null;
}
export interface Project {
  id: string;
  title: string;
  description?: string;
  status: string;
  owner_id: string;
  created_at: string;
}