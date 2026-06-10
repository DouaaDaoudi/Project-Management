import api from "./axios";

import type { Task } from "../types/task";

export interface CreateTaskInput {
  project_id: string;
  title: string;
  description?: string;
  assigned_employee_id?: string;
  status?: string;
  deadline?: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  assigned_employee_id?: string;
  status?: string;
  deadline?: string;
}

export const getTasks = async (): Promise<Task[]> => {
  const response = await api.get<Task[]>("/tasks/");
  return response.data;
};

export const getProjectTasks = async (projectId: string): Promise<Task[]> => {
  const response = await api.get<Task[]>(`/tasks/project/${projectId}`);
  return response.data;
};

export const getEmployeeTasks = async (employeeId: string): Promise<Task[]> => {
  const response = await api.get<Task[]>(`/tasks/employee/${employeeId}`);
  return response.data;
};

export const createTask = async (payload: CreateTaskInput): Promise<Task> => {
  const response = await api.post<Task>("/tasks/", payload);
  return response.data;
};

export const updateTask = async (id: string, payload: UpdateTaskInput): Promise<Task> => {
  const response = await api.put<Task>(`/tasks/${id}`, payload);
  return response.data;
};

export const deleteTask = async (id: string) => {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
};
