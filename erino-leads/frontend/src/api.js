const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000";

const api = {
  // Login user
  login: async (email, password) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      credentials: "include",
    });
    if (!res.ok) throw new Error("Login failed");
    return res.json();
  },

  // Register user
  register: async ({ name, email, password }) => {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
      credentials: "include",
    });
    if (!res.ok) throw new Error("Registration failed");
    return res.json();
  },

  // Get current logged-in user
  getCurrentUser: async () => {
    const res = await fetch(`${API_BASE}/auth/me`, {
      method: "GET",
      credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to fetch current user");
    return res.json();
  },

  // Get leads
  getLeads: async () => {
    const res = await fetch(`${API_BASE}/leads`, {
      method: "GET",
      credentials: "include",
    });
    if (!res.ok) throw new Error("Failed to fetch leads");
    return res.json();
  },
};

export default api;
