export const isSellerLoggedIn = () => localStorage.getItem("seller-auth") === "true";
export const loginSeller = () => localStorage.setItem("seller-auth", "true");
export const logoutSeller = () => {
  localStorage.removeItem("seller-auth");
  localStorage.removeItem("sellerToken");
  localStorage.removeItem("sellerUser");
};

export const saveSellerAuth = ({ token, user }) => {
  localStorage.setItem("sellerToken", token);
  localStorage.setItem("sellerUser", JSON.stringify(user));
};

export const getSellerToken = () => localStorage.getItem("sellerToken");

export const getSellerUser = () => {
  const raw = localStorage.getItem("sellerUser");
  return raw ? JSON.parse(raw) : null;
};

export const sellerAuthHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getSellerToken()}`,
});
