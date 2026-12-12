/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Send authenticated character requests and handle expired tokens.
*/
const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function readSession() {
  try {
    const rawSession = sessionStorage.getItem("session");
    if (!rawSession) return null;
    const session = JSON.parse(rawSession);
    if (!session?.token || !session?.user?._id) return null;
    return session;
  } catch {
    sessionStorage.removeItem("session");
    return null;
  }
}

// This helper accepts a serialized body from the character forms.
export async function apiRequest(path, options = {}) {
  const session = readSession();
  if (!session) {
    window.location.assign("/signin");
    throw new ApiError("Your session has expired. Please sign in.", 401);
  }

  const headers = new Headers(options.headers || {});
  headers.set("Content-Type", "application/json");
  headers.set("Accept", "application/json");
  headers.set("Authorization", `Bearer ${session.token}`);

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new ApiError("Unable to connect to the server. Check your connection and try again.");
  }

  if (response.status === 401) {
    sessionStorage.removeItem("session");
    window.location.assign("/signin");
    throw new ApiError("Your session has expired. Please sign in again.", 401);
  }

  let result = {};
  try {
    result = await response.json();
  } catch {
    // Keep an empty response object when the server does not return JSON.
  }

  if (!response.ok) {
    throw new ApiError(result.error || result.message || "The request failed. Please try again.", response.status);
  }
  return result;
}
