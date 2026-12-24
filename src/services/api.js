const API_URL = "https://game-library-gdkq.onrender.com";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

export const authAPI = {
  register: (userData) =>
    request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    }),

  login: (credentials) =>
    request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),

  getCurrentUser: () => request("/api/auth/me"),

  logout: () =>
    request("/api/auth/logout", {
      method: "POST",
    }),
};

export const gamesAPI = {
  getAll: () => request("/api/games"),

  getById: (id) => request(`/api/games/${id}`),

  create: (gameData) =>
    request("/api/games", {
      method: "POST",
      body: JSON.stringify(gameData),
    }),

  update: (id, gameData) =>
    request(`/api/games/${id}`, {
      method: "PUT",
      body: JSON.stringify(gameData),
    }),

  delete: (id) =>
    request(`/api/games/${id}`, {
      method: "DELETE",
    }),
};