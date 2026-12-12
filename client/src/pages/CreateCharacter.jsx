/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Create a character with a UTC activation date.
*/
import { useEffect, useState } from "react";
import { apiRequest, readSession } from "../helpers/api-helper.js";
import {
  CHARACTER_CLASSES,
  CHARACTER_DEFAULTS,
  CHARACTER_HAIR_COLORS,
  CHARACTER_PORTRAITS,
  CHARACTER_RACES,
  CHARACTER_SKIN_TONES,
  CHARACTER_STATUSES,
} from "../constants/characterFields.js";
import "../styles/CreateCharacter.css";

function CreateCharacter() {
  const [form, setForm] = useState(CHARACTER_DEFAULTS);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Secure pages require the session created by the sign-in flow.
  useEffect(() => {
    if (!readSession()) window.location.assign("/signin");
  }, []);

  // Clear feedback when the player changes a field.
  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError("");
    setSuccess("");
  };

  const submitForm = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.activationDate) {
      setError("Choose an activation date before saving.");
      return;
    }

    // Store the selected calendar date at midnight UTC, as required by the project guide.
    let activationDate;
    try {
      activationDate = new Date(`${form.activationDate}T00:00:00Z`).toISOString();
    } catch {
      setError("Enter a valid activation date.");
      return;
    }

    const payload = {
      name: form.name,
      biography: form.biography,
      race: form.race,
      characterClass: form.characterClass,
      portrait: form.portrait,
      hairColor: form.hairColor,
      skinTone: form.skinTone,
      status: form.status,
      activationDate,
    };

    setSaving(true);
    try {
      await apiRequest("/api/characters", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setSuccess("Character created successfully. Opening My Characters…");
      window.location.assign("/my-characters");
    } catch (requestError) {
      setError(requestError.message || "Unable to save your character. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="character-page">
      <section className="character-panel" aria-labelledby="create-character-title">
        <header className="character-heading">
          <p className="eyebrow">GENERIC FANTASY MMO</p>
          <h1 id="create-character-title">Create your character</h1>
          <p>Choose your hero's identity, appearance and activation date.</p>
        </header>

        {error && <div className="form-alert form-alert-error" role="alert">{error}</div>}
        {success && <div className="form-alert form-alert-success" role="status">{success}</div>}

        <form onSubmit={submitForm}>
          <div className="form-section">
            <h2>Character details</h2>
            <div className="form-grid">
              <label className="field field-full">
                <span>Name <b aria-hidden="true">*</b></span>
                <input
                  name="name"
                  value={form.name}
                  onChange={updateField}
                  maxLength={40}
                  required
                  placeholder="Enter a character name"
                />
                <small>{form.name.length}/40 characters</small>
              </label>

              <label className="field field-full">
                <span>Biography <b aria-hidden="true">*</b></span>
                <textarea
                  name="biography"
                  value={form.biography}
                  onChange={updateField}
                  maxLength={1000}
                  required
                  rows={5}
                  placeholder="Tell the world about your character…"
                />
                <small>{form.biography.length}/1000 characters</small>
              </label>

              <label className="field">
                <span>Race <b aria-hidden="true">*</b></span>
                <select name="race" value={form.race} onChange={updateField} required>
                  {CHARACTER_RACES.map((race) => <option key={race} value={race}>{race}</option>)}
                </select>
              </label>

              <label className="field">
                <span>Class <b aria-hidden="true">*</b></span>
                <select name="characterClass" value={form.characterClass} onChange={updateField} required>
                  {CHARACTER_CLASSES.map((characterClass) => (
                    <option key={characterClass} value={characterClass}>{characterClass}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="form-section">
            <h2>Appearance</h2>
            <div className="portrait-options" role="group" aria-label="Choose a portrait">
              {CHARACTER_PORTRAITS.map((portrait) => (
                <label className={`portrait-option ${form.portrait === portrait ? "selected" : ""}`} key={portrait}>
                  <input
                    type="radio"
                    name="portrait"
                    value={portrait}
                    checked={form.portrait === portrait}
                    onChange={updateField}
                  />
                  <img src={`/images/${portrait}`} alt={`${portrait.replace(".png", "")} character portrait`} />
                  <span>{portrait === "portrait1.png" ? "Portrait One" : "Portrait Two"}</span>
                </label>
              ))}
            </div>

            <div className="form-grid appearance-grid">
              <label className="field">
                <span>Hair colour</span>
                <select name="hairColor" value={form.hairColor} onChange={updateField}>
                  {CHARACTER_HAIR_COLORS.map((color) => <option key={color} value={color}>{color[0].toUpperCase() + color.slice(1)}</option>)}
                </select>
              </label>

              <label className="field">
                <span>Skin tone</span>
                <select name="skinTone" value={form.skinTone} onChange={updateField}>
                  {CHARACTER_SKIN_TONES.map((tone) => <option key={tone} value={tone}>{tone[0].toUpperCase() + tone.slice(1)}</option>)}
                </select>
              </label>
            </div>
          </div>

          <div className="form-section">
            <h2>Activation</h2>
            <div className="form-grid">
              <label className="field">
                <span>Status <b aria-hidden="true">*</b></span>
                <select name="status" value={form.status} onChange={updateField} required>
                  {CHARACTER_STATUSES.map((status) => (
                    <option key={status} value={status}>{status[0].toUpperCase() + status.slice(1)}</option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Activation date <b aria-hidden="true">*</b></span>
                <input
                  type="date"
                  name="activationDate"
                  value={form.activationDate}
                  onChange={updateField}
                  required
                />
                <small>Saved at midnight UTC for the selected date.</small>
              </label>
            </div>
          </div>

          <div className="form-actions">
            <button className="secondary-button" type="button" onClick={() => window.location.assign("/my-characters")} disabled={saving}>
              Cancel
            </button>
            <button className="primary-button" type="submit" disabled={saving}>
              {saving ? "Saving character…" : "Create character"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default CreateCharacter;
