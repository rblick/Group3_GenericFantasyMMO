/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Send JSON requests and clear expired sessions.
*/
import { clearSession, getSession } from "./auth.js";

const baseUrl = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/$/, "");

export async function api(path, { method = "GET", body, auth = false } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const token = auth && getSession()?.token;
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(baseUrl + path, {
      method, headers, keepalive: path === "/auth/signout", body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Cannot reach the server. Check your connection and try again.");
  }

  // A failed login stays on the form. Protected pages react to session removal.
  if (response.status === 401 && (!auth || token === getSession()?.token)) {
    clearSession();
  }
  if (response.status === 204) return null;
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const error = new Error(data?.error || data?.message || `Request failed (${response.status}).`);
    error.status = response.status;
    throw error;
  }
  if (!data) throw new Error("Unexpected server response. Check the API address.");
  return data;
}

// Sign out locally even when the API is offline.
export function logout() {
  clearSession();
  api("/auth/signout").catch(() => {});
  window.location.replace("/signin");
}
