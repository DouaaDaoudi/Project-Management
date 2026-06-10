import api from "./axios";

import type { User } from "../types/user";

export interface CreateUserInput {
  full_name: string;
  email: string;
  password: string;
  role: string;
}

export interface UpdateUserInput {
  full_name?: string;
  email?: string;
  role?: string;
}

export const getUsers = async (): Promise<User[]> => {
  const response = await api.get<User[]>("/users/");
  return response.data;
};

export const getUserById = async (id: string): Promise<User> => {
  const response = await api.get<User>(`/users/${id}`);
  return response.data;
};

export const createUser = async (payload: CreateUserInput): Promise<User> => {
  const response = await api.post<User>("/users/", payload);
  return response.data;
};

export const updateUser = async (id: string, payload: UpdateUserInput): Promise<User> => {
  const response = await api.put<User>(`/users/${id}`, payload);
  return response.data;
};

export const deleteUser = async (id: string) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};
