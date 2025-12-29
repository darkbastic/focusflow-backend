import { api } from "./apiClient";

export const getTask = () => api.get("/tasks/");

export const createTask = (title, description) => {
  return api.post("/tasks/", { title, description });
};

export const updateTask = (id, data) => api.put(`/tasks/${id}`, data);

export const deleteTask = (id) => api.delete(`/tasks/${id}`);
