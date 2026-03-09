import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((req) => {
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem("token");
        if (token) {
          req.headers["Authorization"] = `Bearer ${token}`;
        }
    }
    return req;
});