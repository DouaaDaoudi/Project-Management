import api from "./axios";

import type { Budget } from "../types/budget";

export interface CreateBudgetInput {
  project_id: string;
  initial_budget: number;
  spent_budget: number;
}

export interface UpdateBudgetInput {
  initial_budget?: number;
  spent_budget?: number;
}

export const getBudgets = async (): Promise<Budget[]> => {
  const response = await api.get<Budget[]>("/budgets/");
  return response.data;
};

export const getProjectBudget = async (projectId: string): Promise<Budget> => {
  const response = await api.get<Budget>(`/budgets/project/${projectId}`);
  return response.data;
};

export const createBudget = async (payload: CreateBudgetInput): Promise<Budget> => {
  const response = await api.post<Budget>("/budgets/", payload);
  return response.data;
};

export const updateBudget = async (id: string, payload: UpdateBudgetInput): Promise<Budget> => {
  const response = await api.put<Budget>(`/budgets/${id}`, payload);
  return response.data;
};

export const deleteBudget = async (id: string) => {
  const response = await api.delete(`/budgets/${id}`);
  return response.data;
};
