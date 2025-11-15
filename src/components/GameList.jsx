import React from "react";
import GameCard from "./GameCard";

const GameList = ({ games, onSelectGame, onEdit, onDelete }) => {
  return (
    <div className="game-list">
      {games.map(game => (
        <div key={game.id}>
          <GameCard game={game} onClick={() => onSelectGame(game)} />
          <button onClick={() => onEdit(game)}>Editar</button>
          <button onClick={() => onDelete(game.id)}>Eliminar</button>
        </div>
      ))}
    </div>
  );
};

export default GameList;
