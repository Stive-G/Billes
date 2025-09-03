import { useState } from "react";
import Billes from "./components/Billes";
import Player from "./components/Player";
import Game from "./components/Game";

export default function App() {
  const [step, setStep] = useState("register"); // "register" -> "setup" -> "play"
  const [players, setPlayers] = useState(null);
  const [count, setCount] = useState(10); // choix initial

  const handlePlayersSubmit = ({ player1, player2 }) => {
    setPlayers({ player1, player2 });
    setStep("setup");
  };

  const startGame = () => {
    if (count < 1) return;
    setStep("play");
  };

  const restartAll = () => {
    setStep("register");
    setPlayers(null);
    setCount(10);
  };

  return (
    <div className="app">
      <h1 className="title">Jeu des Billes</h1>
      <p className="subtitle">Deux players, 1/2/3 billes par tour, mais jamais le même nombre qu’au coup précédent.</p>

      {step === "register" && <Player onSubmit={handlePlayersSubmit} />}

      {step !== "register" && players && (
        <div className="panel" style={{ margin: "16px 0" }}>
          <strong>players :</strong>{" "}
          {players.player1.firstName} {players.player1.lastName} vs{" "}
          {players.player2.firstName} {players.player2.lastName}
        </div>
      )}

      {step === "setup" && (
        <div className="panel">
          <h2 style={{ marginTop: 0 }}>Choisir le nombre initial de billes</h2>

          <div style={{ maxWidth: 240 }}>
            <label>Nombre de billes</label>
            <input type="number" min={1} value={count} onChange={(e) => setCount(Number(e.target.value))}/>
          </div>

          <div className="grid-marbles" style={{ marginTop: 12 }}>
            {Array.from({ length: Math.max(0, count) }).map((_, i) => (
              <Billes key={i} />
            ))}
          </div>

          <div className="actions">
            <button onClick={() => setStep("register")} className="btn btn-secondary"> Modifier les players</button>
            <button onClick={startGame} className="btn btn-success"> Commencer la partie</button>
          </div>
        </div>
      )}

      {step === "play" && players && (
        <Game players={players} initialCount={count} onRestart={restartAll}/>
      )}
    </div>
  );
}
