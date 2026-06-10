import api from "./axios";

import type { Project, ProjectDetails } from "../types/project";

export interface CreateProjectInput {
  name: string;
  description?: string;
  status?: string;
  start_date?: string;
  deadline?: string;
}

export interface UpdateProjectInput {
  name?: string;
  description?: string;
  status?: string;
  start_date?: string;
  deadline?: string;
}

export const getProjects = async (): Promise<Project[]> => {
  const response = await api.get<Project[]>("/projects/");
  return response.data;
};

export const getProjectById = async (id: string): Promise<Project> => {
  const response = await api.get<Project>(`/projects/${id}`);
  return response.data;
};

export const getProjectDetails = async (id: string): Promise<ProjectDetails> => {
  const response = await api.get<ProjectDetails>(`/projects/${id}/details`);
  return response.data;
};

export const createProject = async (payload: CreateProjectInput): Promise<Project> => {
  const response = await api.post<Project>("/projects/", payload);
  return response.data;
};

export const updateProject = async (id: string, payload: UpdateProjectInput): Promise<Project> => {
  const response = await api.put<Project>(`/projects/${id}`, payload);
  return response.data;
};

export const deleteProject = async (id: string) => {
  const response = await api.delete(`/projects/${id}`);
  return response.data;
};
