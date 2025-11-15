import GameCard from "../components/GameCard";
import React, { useEffect, useState } from "react";


function Library() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/games/all")
      .then(res => res.json())
      .then(data => setGames(data))
      .catch(err => console.error(err));
  }, []);

  const markComplete = (id) => {
    setGames(games.map(game =>
      game._id === id ? { ...game, progreso: "Completado" } : game
    ));
  };

  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {games.map(game => (
        <GameCard key={game._id} game={game} onComplete={markComplete} />
      ))}
    </div>
  );
}

export default Library;
