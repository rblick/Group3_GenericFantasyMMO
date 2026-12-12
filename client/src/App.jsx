// Generic Fantasy MMO | Group 3 | Temporary sign-in wiring until the team router is merged.
// Student IDs (members 1-5): pending team confirmation
import { useEffect, useState } from "react";
import "./App.css";
import Signin from "./pages/Signin.jsx";
import { useSession } from "./auth.js";
import { api, logout } from "./api.js";

function App() {
  const session = useSession();
  const [message, setMessage] = useState("");
  const privatePage = window.location.pathname === "/my-characters";

  // Temporary protected request for testing expiry before the dashboard exists.
  useEffect(() => {
    if (!privatePage) return;
    if (!session?.token) {
      window.location.replace("/signin");
      return;
    }
    api("/api/characters/mine", { auth: true })
      .then(() => setMessage("Account verified. Character dashboard pending."))
      .catch((err) => setMessage(err.message));
  }, [privatePage, session?.token]);

  if (privatePage && !session) return null;
  if (privatePage) return (
    <main>
      <h2>Welcome, {session.user.name}</h2>
      <p role="status">{message || "Checking account…"}</p>
      <button onClick={logout}>Sign out</button>
    </main>
  );
  if (window.location.pathname === "/signin") return <Signin />;
  return (
    <>
      <h1>Welcome to Frontend</h1>
      {session ? <a href="/my-characters">My characters</a> : <a href="/signin">Sign in</a>}
    </>
  );
}

export default App;
