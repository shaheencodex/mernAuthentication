import axios from "axios";

// Use the environment variable set in frontend/.env (Create React App prefix)
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Helper to set/remove the Authorization header and persist the token
export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    try {
      localStorage.setItem("token", token);
    } catch (e) {
      // ignore storage errors (e.g., SSR or private mode)
    }
  } else {
    delete api.defaults.headers.common["Authorization"];
    try {
      localStorage.removeItem("token");
    } catch (e) {}
  }
};

// If a token exists in localStorage on app load, set it
try {
  const storedToken = localStorage.getItem("token");
  if (storedToken)
    api.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
} catch (e) {}

export default api;
