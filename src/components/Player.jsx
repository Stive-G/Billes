import { useState } from "react";

export default function Player({ onSubmit }) {
  const [player1, setPlayer1] = useState({ firstName: "", lastName: "" });
  const [player2, setPlayer2] = useState({ firstName: "", lastName: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!player1.firstName || !player1.lastName || !player2.firstName || !player2.lastName) {
      setError("Remplis les 4 champs avant de continuer.");
      return;
    }
    if (
      player1.firstName.trim().toLowerCase() === player2.firstName.trim().toLowerCase() &&
      player1.lastName.trim().toLowerCase() === player2.lastName.trim().toLowerCase()
    ) {
      setError("Les deux Players ne peuvent pas avoir exactement le même nom.");
      return;
    }

    setError("");
    onSubmit({ player1, player2 });
  };

  return (
    <form onSubmit={handleSubmit} className="panel" style={{ maxWidth: 560 }}>
      <h2 style={{ marginTop: 0 }}>Inscription des Players</h2>

      <div className="form-grid">
        <div>
          <label>Player 1 — Prénom</label>
          <input value={player1.firstName} onChange={(e) => setPlayer1({ ...player1, firstName: e.target.value })} placeholder="Prénom"/>
        </div>
        <div>
          <label>Player 1 — Nom</label>
          <input value={player1.lastName} onChange={(e) => setPlayer1({ ...player1, lastName: e.target.value })} placeholder="Nom"/>
        </div>

        <div>
          <label>Player 2 — Prénom</label>
          <input value={player2.firstName} onChange={(e) => setPlayer2({ ...player2, firstName: e.target.value })} placeholder="Prénom"/>
        </div>
        <div>
          <label>Player 2 — Nom</label>
          <input value={player2.lastName} onChange={(e) => setPlayer2({ ...player2, lastName: e.target.value })} placeholder="Nom"/>
        </div>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="actions">
        <button type="submit" className="btn btn-primary">Continuer</button>
      </div>
    </form>
  );
}
