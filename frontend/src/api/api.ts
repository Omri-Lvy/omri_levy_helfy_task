import axios from "axios";

const serverBaseUrl = import.meta.env.VITE_SERVER_BASE_URL;

const api = axios.create({
  baseURL: serverBaseUrl ?? "http://localhost:4000/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

export default api;
