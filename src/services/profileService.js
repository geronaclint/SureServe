import { authHeaders } from "./authService";
import { sellerAuthHeaders, getSellerToken } from "../utils/sellerAuth";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/profile`;

export const getProfile = async () => {
  const res = await fetch(API_URL, { headers: authHeaders() });
  return res.json();
};

export const updateProfile = async (data) => {
  const res = await fetch(API_URL, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getDashboardStats = async () => {
  const res = await fetch(`${API_URL}/dashboard-stats`, {
    headers: authHeaders(),
  });
  return res.json();
};

export const getSellerStats = async () => {
  const headers = getSellerToken() ? sellerAuthHeaders() : authHeaders();
  const res = await fetch(`${API_URL}/seller-stats`, { headers });
  return res.json();
};
