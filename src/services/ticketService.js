import { authHeaders } from "./authService";
import { sellerAuthHeaders, getSellerToken } from "../utils/sellerAuth";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/tickets`;

function getHeaders() {
  // If seller token exists, prefer it for ticket operations
  if (getSellerToken()) return sellerAuthHeaders();
  return authHeaders();
}

export const createTicket = async (data) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: authHeaders(),  // buyers create tickets with buyer auth
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getTickets = async () => {
  const res = await fetch(API_URL, { headers: getHeaders() });
  return res.json();
};

export const updateTicketStatus = async (id, status) => {
  const res = await fetch(`${API_URL}/${id}/status`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify({ status }),
  });
  return res.json();
};

export const deleteTicket = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
  });
  return res.json();
};
