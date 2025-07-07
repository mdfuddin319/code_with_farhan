import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api", // Change if backend is hosted
});

export const fetchTasks = () => API.get("/tasks/");
export const fetchCategories = () => API.get("/categories/");
export const fetchContext = () => API.get("/context/");
export const addTask = (task: any) => API.post("/tasks/", task);
export const addContext = (ctx: any) => API.post("/context/", ctx);
export const getAiSuggestions = () => API.post("/tasks/ai_suggestions/");
