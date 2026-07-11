const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3333";

function getToken() {
  return localStorage.getItem("token");
}

async function request(endpoint, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(getToken() && { "X-Authorization": getToken() }),
    ...options.headers
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "API error");
  }

  return data;
}

export async function register(user) {
  return request("/user", {
    method: "POST",
    body: JSON.stringify(user)
  });
}

export async function login(credentials) {
  const data = await request("/login", {
    method: "POST",
    body: JSON.stringify(credentials)
  });

  if (data && data.token) {
    localStorage.setItem("token", data.token);
  }

  return data;
}

export async function logout() {
  await request("/logout", {
    method: "POST"
  });

  localStorage.removeItem("token");
}

export async function getEvents() {
  return request("/events");
}

export async function getEventById(eventId) {
  return request(`/events/${eventId}`);
}

export async function createEvent(event) {
  return request("/events", {
    method: "POST",
    body: JSON.stringify(event)
  });
}
