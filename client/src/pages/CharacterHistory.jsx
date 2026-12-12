/*
  Generic Fantasy MMO | COMP229 Group 3
  Student IDs: 300808673, 301542825, 301581186, 301454666, 301522695
  Display the signed-in activity timeline.
*/
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiRequest } from "../helpers/api-helper.js";

export default function CharacterHistory() {
  const { id } = useParams();
  const [entries, setEntries] = useState(null);
  const [error, setError] = useState("");

  // The protected endpoint returns newest first for any signed-in account.
  useEffect(() => {
    let current = true;
    setError("");
    setEntries(null);
    apiRequest("/api/characters/" + id + "/history")
      .then(data => { if (current) setEntries(data); })
      .catch(err => {
        if (current) setError(err.status === 404 ? "Character unavailable" : err.message);
      });
    return () => { current = false; };
  }, [id]);

  return (
    <main>
      <h1>Character history</h1>
      {error && <p role="alert">{error}</p>}
      {!entries && !error && <p>Loading history…</p>}
      {entries?.length === 0 && <p>No changes recorded.</p>}
      <ol className="list-unstyled">
        {entries?.map((entry, index) => (
          <li className="panel mb-3" key={entry.occurredAt + "-" + index}>
            <strong>{entry.actorUsername}</strong> · <time dateTime={entry.occurredAt}>
              {new Date(entry.occurredAt).toLocaleString()}
            </time>
            <p className="mb-0 mt-2">{entry.description}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
