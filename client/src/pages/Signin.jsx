/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Authenticate an existing account.
*/
import { useState } from "react";
import { api } from "../api.js";
import { saveSession } from "../auth.js";

export default function Signin() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  // Save only a successful login before opening the private page.
  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      const session = await api("/auth/signin", {
        method: "POST",
        body: { email: form.get("email"), password: form.get("password") },
      });
      if (!session.token || !session.user?._id) throw new Error("Invalid login response.");
      saveSession(session);
      window.location.replace("/my-characters");
    } catch (err) {
      setError(err.message);
      setPending(false);
    }
  }

  return (
    <section aria-labelledby="signin-title">
      <h2 id="signin-title">Sign in</h2>
      <form onSubmit={submit}>
        <p><label>Email<br />
          <input type="email" name="email" autoComplete="email" required />
        </label></p>
        <p><label>Password<br />
          <input type="password" name="password" autoComplete="current-password" required />
        </label></p>
        {error && <p role="alert">{error}</p>}
        <button disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
      </form>
    </section>
  );
}
