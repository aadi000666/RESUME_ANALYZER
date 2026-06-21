import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_URL,
});

export const analyzeResume = (formData) =>
  api.post("/resume/analyze", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const getHistory = () => api.get("/resume/history");

export const getResumeById = (id) => api.get(`/resume/${id}`);

export const deleteResume = (id) => api.delete(`/resume/${id}`);
