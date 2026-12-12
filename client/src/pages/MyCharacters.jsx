/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Manage owned characters and confirm retirement.
*/
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../helpers/api-helper.js";

// Scheduled is a display label only.
function statusLabel(character) {
  if (character.status === "active" && Date.parse(character.activationDate) > Date.now()) {
    return "scheduled";
  }
  return character.status;
}

export default function MyCharacters() {
  const [characters, setCharacters] = useState(null);
  const [error, setError] = useState("");
  const [pending, setPending] = useState("");

  // The private list includes drafts and retired characters.
  useEffect(() => {
    let current = true;
    apiRequest("/api/characters/mine")
      .then(data => { if (current) setCharacters(data); })
      .catch(err => { if (current) setError(err.message); });
    return () => { current = false; };
  }, []);

  // Keep retired characters in the owner's list.
  async function retire(character) {
    if (!window.confirm("Retire " + character.name + "? They will leave the public directory.")) return;
    setPending(character._id);
    setError("");
    try {
      const updated = await apiRequest("/api/characters/" + character._id + "/retire", { method: "PATCH" });
      setCharacters(list => list.map(item => item._id === updated._id ? updated : item));
    } catch (err) {
      setError(err.message);
    } finally {
      setPending("");
    }
  }

  return (
    <main>
      <h1>My Characters</h1>
      {error && <p role="alert">{error}</p>}
      {!characters && !error && <p>Loading characters…</p>}
      {characters?.length === 0 && <p>No characters yet. <Link to="/characters/new">Create Character</Link></p>}
      <div className="roster">
        {characters?.map(character => {
          const status = statusLabel(character);
          const path = "/characters/" + character._id;
          return (
            <article className="panel" key={character._id}>
              <img className="portrait" src={"/images/" + character.portrait} alt="" />
              <h2>{character.name}</h2>
              <p>{character.race} · {character.characterClass}</p>
              <p>Activation {character.activationDate.slice(0, 10)} UTC</p>
              <p><span className={"badge " + status}>{status}</span></p>
              <div className="d-flex gap-3 align-items-center flex-wrap">
                <Link to={path + "/edit"}>Edit</Link>
                <Link to={path + "/history"}>History</Link>
                <button disabled={!!pending || status === "retired"} onClick={() => retire(character)}>
                  {pending === character._id ? "Retiring…" : "Retire"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
