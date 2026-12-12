/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Show a public character profile and portrait.
*/
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api.js";
import { useSession } from "../auth.js";

export default function CharacterDetail() {
  const { id } = useParams();
  const session = useSession();
  const [character, setCharacter] = useState(null);
  const [error, setError] = useState("");

  // Always use the public projection, even for signed-in owners.
  useEffect(() => {
    let current = true;
    setError("");
    setCharacter(null);
    api("/api/characters/public/" + id)
      .then(data => { if (current) setCharacter(data); })
      .catch(err => {
        if (current) setError(err.status === 404 ? "Character unavailable" : err.message);
      });
    return () => { current = false; };
  }, [id]);

  if (error) return <p role="alert">{error}</p>;
  if (!character) return <p>Loading character…</p>;
  return (
    <main className="panel">
      <img className="portrait" src={"/images/" + character.portrait} alt={character.name + " portrait"} />
      <h1>{character.name}</h1>
      <p>{character.race} · {character.characterClass}</p>
      <p>Hair colour — {character.hairColor} · Skin tone — {character.skinTone}</p>
      <h2>Biography</h2>
      <p className="biography">{character.biography}</p>
      <Link to="/characters">Directory</Link>
      {session && <Link className="ms-3" to={"/characters/" + id + "/history"}>History</Link>}
    </main>
  );
}
