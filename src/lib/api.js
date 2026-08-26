const API_BASE = import.meta.env.VITE_API_BASE || "/api";

export async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Request failed.");
  return data;
}

export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem("aasra_user") || "null");
  } catch {
    return null;
  }
};

export const saveSession = ({ token, user }) => {
  localStorage.setItem("aasra_token", token);
  localStorage.setItem("aasra_user", JSON.stringify(user));
};
