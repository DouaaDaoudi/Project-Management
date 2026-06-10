import api from "./axios";

import type { AuthResponse, LoginData, RegisterData } from "../types/auth";

export const loginUser = async (credentials: LoginData): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/auth/login", credentials);
  return response.data;
};

export const registerUser = async (userData: RegisterData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};
