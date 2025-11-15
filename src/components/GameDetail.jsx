import React, { useState } from "react";
import ReviewForm from "./ReviewForm";

const GameDetail = ({ game, onUpdateGame, onDeleteGame, onBack, onEdit }) => {
  const [calificacion, setCalificacion] = useState(game.calificacion);
  const [horas, setHoras] = useState(game.horas);

  const handleSave = () => {
    onUpdateGame({ ...game, calificacion, horas });
    onBack();
  };

  return (
    <div className="game-detail">
      <button onClick={onBack}>Volver</button>
      <h2>{game.titulo}</h2>
      <img src={game.imagen || "https://upload.wikimedia.org/wikipedia/en/5/5f/Pacman.png"} alt={game.titulo} />
      <p>Plataforma: {game.plataforma}</p>
      <p>Género: {game.genero}</p>
      <p>Progreso: {game.progreso}</p>

      <div>
        <label>Calificación: </label>
        <input type="number" min="0" max="5" value={calificacion} onChange={(e) => setCalificacion(Number(e.target.value))}/>
      </div>
      <div>
        <label>Horas jugadas: </label>
        <input type="number" min="0" value={horas} onChange={(e) => setHoras(Number(e.target.value))}/>
      </div>

      <ReviewForm />

      <button onClick={handleSave}>Guardar</button>
      <button onClick={() => onEdit(game)}>Editar Juego</button>
      <button onClick={() => onDeleteGame(game.id)}>Eliminar Juego</button>
    </div>
  );
};

export default GameDetail;
