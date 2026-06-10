import api from "./axios";

import type { Assignment } from "../types/assignment";

export interface CreateAssignmentInput {
  project_id: string;
  employee_id: string;
  allocation_percentage?: number;
}

export const getAssignments = async (): Promise<Assignment[]> => {
  const response = await api.get<Assignment[]>("/assignments/");
  return response.data;
};

export const getProjectAssignments = async (projectId: string): Promise<Assignment[]> => {
  const response = await api.get<Assignment[]>(`/assignments/project/${projectId}`);
  return response.data;
};

export const getEmployeeAssignments = async (employeeId: string): Promise<Assignment[]> => {
  const response = await api.get<Assignment[]>(`/assignments/employee/${employeeId}`);
  return response.data;
};

export const createAssignment = async (payload: CreateAssignmentInput): Promise<Assignment> => {
  const response = await api.post<Assignment>("/assignments/", payload);
  return response.data;
};

export const deleteAssignment = async (id: string) => {
  const response = await api.delete(`/assignments/${id}`);
  return response.data;
};
