import React from "react";

function GameCard({ game, onComplete }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 15, margin: 10, borderRadius: 10, boxShadow: "2px 2px 8px #aaa" }}>
      <h2>{game.titulo}</h2>
      <p><strong>Género:</strong> {game.genero}</p>
      <p><strong>Plataforma:</strong> {game.plataforma}</p>
      <p><strong>Progreso:</strong> {game.progreso}</p>
      <p><strong>Calificación:</strong> {game.calificacion} ⭐</p>
      {game.imagen && <img src={game.imagen} alt={game.titulo} width="150" />}
      <br />
      <button onClick={() => onComplete(game._id)} style={{ marginTop: 10 }}>
        Marcar como completado
      </button>
    </div>
  );
}

export default GameCard;
