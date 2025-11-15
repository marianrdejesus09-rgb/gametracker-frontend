import React from "react";

const GameCard = ({ game, onClick }) => {
  return (
    <div className="game-card" onClick={onClick}>
      <img src={game.imagen} alt={game.titulo}/>
      <h3>{game.titulo}</h3>
      <p>Plataforma: {game.plataforma}</p>
      <p>Progreso: {game.progreso}</p>
      <p>Calificación: {game.calificacion}</p>
    </div>
  );
};

export default GameCard;
