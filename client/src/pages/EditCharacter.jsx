/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Load and update the owner's character.
*/
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../helpers/api-helper.js";
import {
  CHARACTER_DEFAULTS, CHARACTER_CLASSES, CHARACTER_RACES, CHARACTER_PORTRAITS,
  CHARACTER_HAIR_COLORS, CHARACTER_SKIN_TONES, CHARACTER_STATUSES,
} from "../constants/characterFields.js";

const choices = [
  ["race", "Race", CHARACTER_RACES],
  ["characterClass", "Class", CHARACTER_CLASSES],
  ["portrait", "Portrait", CHARACTER_PORTRAITS],
  ["hairColor", "Hair colour", CHARACTER_HAIR_COLORS],
  ["skinTone", "Skin tone", CHARACTER_SKIN_TONES],
  ["status", "Status", CHARACTER_STATUSES],
];

function message(err) {
  return err.status === 404 ? "Character unavailable" : err.message;
}

export default function EditCharacter() {
  const { id } = useParams();
  const path = "/api/characters/" + id;
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let current = true;
    setForm(null);
    setError("");
    apiRequest(path).then(character => {
      if (!current) return;
      // Copy only the creation form's editable fields.
      const fields = { ...CHARACTER_DEFAULTS };
      for (const key of Object.keys(fields)) fields[key] = character[key] ?? fields[key];
      fields.activationDate = fields.activationDate.slice(0, 10);
      setForm(fields);
    }).catch(err => { if (current) setError(message(err)); });
    return () => { current = false; };
  }, [path]);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  // Match the UTC date format used on the creation page.
  async function save(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const activationDate = new Date(form.activationDate + "T00:00:00Z").toISOString();
      await apiRequest(path, { method: "PUT", body: JSON.stringify({ ...form, activationDate }) });
      navigate("/my-characters");
    } catch (err) {
      setError(message(err));
      setSaving(false);
    }
  }

  if (!form) return error ? <p role="alert">{error}</p> : <p>Loading character…</p>;
  return (
    <main className="panel narrow">
      <h1>Edit character</h1>
      <form onSubmit={save}>
        <label>Name<input required name="name" value={form.name} maxLength={40} onChange={change} /></label>
        <label>Biography<textarea required name="biography" rows={5} maxLength={1000}
          value={form.biography} onChange={change} /></label>
        <img className="portrait" src={"/images/" + form.portrait} alt="Selected character portrait" />
        {choices.map(([key, label, values]) => (
          <label key={key}>{label}
            <select name={key} value={form[key]} onChange={change} required>
              {values.map(value => <option key={value}>{value}</option>)}
            </select>
          </label>
        ))}
        <label>Activation date (UTC)<input type="date" required name="activationDate"
          value={form.activationDate} onChange={change} /></label>
        {error && <p role="alert">{error}</p>}
        <button disabled={saving}>{saving ? "Saving…" : "Save changes"}</button>
        <Link className="ms-3" to="/my-characters">Cancel</Link>
      </form>
    </main>
  );
}
