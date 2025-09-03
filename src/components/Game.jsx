import { useEffect, useState } from "react";
import Billes from "./Billes";

const MOVES = [1, 2, 3];

export default function Game({ players, initialCount, onRestart }) {
  const [remaining, setRemaining] = useState(initialCount);
  const [current, setCurrent] = useState(0);         
  const [lastMove, setLastMove] = useState(null);    
  const [history, setHistory] = useState([]);         
  const [winner, setWinner] = useState(null);         

  const allowedMoves = MOVES.filter(m => m !== lastMove && m <= remaining);

  useEffect(() => {
    if (winner === null && allowedMoves.length === 0) {
      const other = current === 0 ? 1 : 0;
      setWinner(other);
    }
  }, [allowedMoves.length, current, winner]);

  const take = (n) => {
    if (winner !== null) return;
    if (!allowedMoves.includes(n)) return;

    const newRemaining = remaining - n;

    setHistory(prev => [
      ...prev,
      { playerIndex: current, taken: n, remainingAfter: newRemaining },
    ]);

    setRemaining(newRemaining);
    setLastMove(n);
    setCurrent(prev => (prev === 0 ? 1 : 0));
  };

  const p1 = players.player1;
  const p2 = players.player2;
  const activePlayer = current === 0 ? p1 : p2;
  const progress = Math.max(0, Math.min(100, Math.round((remaining / initialCount) * 100)));

  return (
    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Plateau</h2>

      {/* Progression */}
      <div style={{ margin: "12px 0" }}>
        <div className="progress">
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>
        <small className="help">{remaining} / {initialCount} billes restantes</small>
      </div>

      {/* Billes */}
      <div className="grid-marbles" aria-label="tas de billes">
        {Array.from({ length: Math.max(0, remaining) }).map((_, i) => (
          <Billes key={i} />
        ))}
      </div>

      {/* Actions */}
      {winner === null ? (
        <div className="card" style={{ marginTop: 12 }}>
          <p style={{ marginTop: 0 }}>
            Tour de <strong>{activePlayer.firstName} {activePlayer.lastName}</strong>
            {lastMove != null && <> — (Dernier coup : <em>{lastMove}</em>)</>}
          </p>

          <div className="actions" style={{ flexWrap: "wrap" }}>
            {MOVES.map((n) => {
              const disabled = !allowedMoves.includes(n) || winner !== null;
              return (
                <button
                  key={n}
                  onClick={() => take(n)}
                  disabled={disabled}
                  className={`btn ${disabled ? "btn-disabled" : "btn-primary"}`}
                >
                  Retirer {n}
                </button>
              );
            })}
          </div>

          <p className="help">
            Règle : on peut retirer 1, 2 ou 3 billes, mais pas le <u>même</u> nombre que le coup précédent.
          </p>
        </div>
      ) : (
        <div className="card" style={{ marginTop: 12, background: "#0f1b33" }}>
          <h3 style={{ marginTop: 0 }}>Fin du jeu</h3>
          <p>
            Gagnant :{" "}
            <strong>
              {winner === 0 ? `${p1.firstName} ${p1.lastName}` : `${p2.firstName} ${p2.lastName}`}
            </strong>
          </p>

          <h4>Résumé des tours</h4>
          <ol className="history">
            {history.map((h, i) => {
              const pl = h.playerIndex === 0 ? p1 : p2;
              return (
                <li key={i}>
                  {pl.firstName} {pl.lastName} a retiré <strong>{h.taken}</strong> bille(s) → restantes : {h.remainingAfter}
                </li>
              );
            })}
          </ol>

          <div className="actions">
            <button onClick={onRestart} className="btn btn-success">Rejouer</button>
          </div>
        </div>
      )}
    </div>
  );
}
