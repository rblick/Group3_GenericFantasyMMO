/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  List publicly visible characters.
*/
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";

export default function Directory() {
  const [characters, setCharacters] = useState(null);
  const [error, setError] = useState("");

  // The server filters by activation time and status.
  useEffect(() => {
    let current = true;
    api("/api/characters")
      .then(data => { if (current) setCharacters(data); })
      .catch(err => { if (current) setError(err.message); });
    return () => { current = false; };
  }, []);

  return (
    <main>
      <h1>Character directory</h1>
      {error && <p role="alert">{error}</p>}
      {!error && !characters && <p>Loading directory…</p>}
      {characters?.length === 0 && <p>No public characters yet.</p>}
      <div className="roster">
        {characters?.map(character => (
          <article className="panel" key={character._id}>
            <img className="portrait" src={"/images/" + character.portrait} alt="" />
            <h2><Link to={"/characters/" + character._id}>{character.name}</Link></h2>
            <p>{character.race} · {character.characterClass}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
