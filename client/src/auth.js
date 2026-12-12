// Generic Fantasy MMO | Group 3 | Share the current tab session with React.
// Student IDs (members 1-5): pending team confirmation
import { useSyncExternalStore } from "react";

// Notify navigation and protected pages whenever the session changes.
export function clearSession() {
  sessionStorage.removeItem("session");
  window.dispatchEvent(new Event("sessionchange"));
}

export function saveSession(session) {
  sessionStorage.setItem("session", JSON.stringify(session));
  window.dispatchEvent(new Event("sessionchange"));
}

export function getSession() {
  const raw = sessionStorage.getItem("session");
  if (raw === null) return null;
  try {
    const session = JSON.parse(raw);
    if (session?.token && session.user?._id) return session;
  } catch {
    // Discard unreadable session data.
  }
  sessionStorage.removeItem("session");
  return null;
}

function subscribe(callback) {
  window.addEventListener("sessionchange", callback);
  return () => window.removeEventListener("sessionchange", callback);
}

// Subscribe to the stored string so the snapshot stays stable between renders.
export function useSession() {
  useSyncExternalStore(subscribe, () => sessionStorage.getItem("session"));
  return getSession();
}
