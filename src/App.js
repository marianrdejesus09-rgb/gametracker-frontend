import React, { useState } from "react";
import GameList from "./components/GameList";
import GameDetail from "./components/GameDetail";
import GameForm from "./components/GameForm";

function App() {
  const [games, setGames] = useState([
    {
      id: 1,
      titulo: "Pacman",
      plataforma: "PC",
      genero: "Arcade",
      imagen: "https://upload.wikimedia.org/wikipedia/en/5/5f/Pacman.png",
      progreso: "No iniciado",
      calificacion: 0,
      horas: 0,
    },
  ]);

  const [selectedGame, setSelectedGame] = useState(null);
  const [editingGame, setEditingGame] = useState(null);

  const handleSelectGame = (game) => {
    setSelectedGame(game);
  };

  const handleAddGame = (game) => {
    const newGame = { ...game, id: Date.now() };
    setGames([...games, newGame]);
  };

  const handleUpdateGame = (updatedGame) => {
    setGames(games.map(g => g.id === updatedGame.id ? updatedGame : g));
  };

  const handleDeleteGame = (id) => {
    setGames(games.filter(g => g.id !== id));
    setSelectedGame(null);
  };

  const handleEditGame = (game) => {
    setEditingGame(game);
  };

  const handleBack = () => {
    setSelectedGame(null);
    setEditingGame(null);
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Mi GameTracker</h1>
      
      {editingGame ? (
        <GameForm
          initialData={editingGame}
          onSave={handleUpdateGame}
          onBack={handleBack}
        />
      ) : selectedGame ? (
        <GameDetail
          game={selectedGame}
          onUpdateGame={handleUpdateGame}
          onDeleteGame={handleDeleteGame}
          onBack={handleBack}
          onEdit={handleEditGame}
        />
      ) : (
        <>
          <GameForm onSave={handleAddGame} />
          <GameList games={games} onSelectGame={handleSelectGame} onEdit={handleEditGame} onDelete={handleDeleteGame}/>
        </>
      )}
    </div>
  );
}

export default App;
