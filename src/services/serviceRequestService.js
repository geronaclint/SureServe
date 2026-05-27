import { authHeaders } from "./authService";
import { sellerAuthHeaders, getSellerToken } from "../utils/sellerAuth";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/service-requests`;

function getHeaders() {
  if (getSellerToken()) return sellerAuthHeaders();
  return authHeaders();
}

export const createServiceRequest = async (data) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: authHeaders(),  // buyers create requests with buyer auth
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getServiceRequests = async () => {
  const res = await fetch(API_URL, { headers: getHeaders() });
  return res.json();
};

export const updateServiceRequestStatus = async (id, status) => {
  const res = await fetch(`${API_URL}/${id}/status`, {
    method: "PUT",
    headers: getHeaders(),
    body: JSON.stringify({ status }),
  });
  return res.json();
};

export const deleteServiceRequest = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
  });
  return res.json();
};
