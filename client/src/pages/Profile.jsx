/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Edit the signed-in account and refresh session details.
*/
import { useEffect, useState } from "react";
import { api } from "../api.js";
import { saveSession, useSession } from "../auth.js";

export default function Profile() {
  const session = useSession();
  const path = "/api/users/" + session?.user._id;
  const [profile, setProfile] = useState(null);
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Ignore late profile responses after navigating away.
  useEffect(() => {
    let current = true;
    api(path, { auth: true })
      .then(user => { if (current) setProfile(user); })
      .catch(err => { if (current) setError(err.message); });
    return () => { current = false; };
  }, [path]);

  // Preserve the token and only send a password if the user entered one.
  async function save(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    const body = { name: profile.name, email: profile.email };
    if (password) body.password = password;
    try {
      const user = await api(path, { method: "PUT", auth: true, body });
      const { _id, name, email } = user;
      saveSession({ token: session.token, user: { _id, name, email } });
      setProfile(user);
      setPassword("");
      setMessage("Profile saved.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (!profile) return error ? <p role="alert">{error}</p> : <p>Loading profile…</p>;
  return (
    <main className="panel narrow">
      <h1>Profile</h1>
      <form onSubmit={save}>
        <label>Username<input required value={profile.name}
          onChange={e => setProfile({ ...profile, name: e.target.value })} /></label>
        <label>Email<input required type="email" value={profile.email}
          onChange={e => setProfile({ ...profile, email: e.target.value })} /></label>
        <label>New password<input type="password" minLength={6} autoComplete="new-password"
          value={password} onChange={e => setPassword(e.target.value)} /></label>
        <p>Leave blank to keep your current password.</p>
        {message && <p role="status">{message}</p>}
        {error && <p role="alert">{error}</p>}
        <button disabled={saving}>{saving ? "Saving…" : "Save profile"}</button>
      </form>
    </main>
  );
}
