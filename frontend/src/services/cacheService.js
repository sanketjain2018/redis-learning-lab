
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5050/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Get Redis cache statistics
export const getCacheStats = async () => {
  const response = await API.get("/cache/stats");
  return response.data;
};

export default API;
