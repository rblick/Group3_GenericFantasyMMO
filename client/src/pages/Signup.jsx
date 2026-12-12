/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Register an account and return to sign-in.
*/
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api.js";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  // Registration does not create a session.
  async function register(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api("/api/users", { method: "POST", body: { name, email, password } });
      navigate("/signin");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <main className="panel narrow">
      <h1>Register</h1>
      <form onSubmit={register}>
        <label>Username<input required value={name} onChange={e => setName(e.target.value)} /></label>
        <label>Email<input required type="email" value={email} onChange={e => setEmail(e.target.value)} /></label>
        <label>Password<input required type="password" autoComplete="new-password" minLength={6}
          value={password} onChange={e => setPassword(e.target.value)} /></label>
        <p>Use at least six characters.</p>
        {error && <p role="alert">{error}</p>}
        <button disabled={saving}>{saving ? "Registering…" : "Register"}</button>
      </form>
    </main>
  );
}
