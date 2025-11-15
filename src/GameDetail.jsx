import React from "react";
import ReviewForm from "./ReviewForm";

export default function GameDetail({ game, onBack }) {
  const [reviews, setReviews] = React.useState([]);

  const addReview = (review) => {
    setReviews([...reviews, review]);
  };

  const deleteReview = (index) => {
    const newReviews = [...reviews];
    newReviews.splice(index, 1);
    setReviews(newReviews);
  };

  return (
    <div style={{ padding: "20px", backgroundColor: "#1a0a2c", color: "#e0cfff" }}>
      <button onClick={onBack} style={{ marginBottom: "10px" }}>Volver</button>
      <h1>{game.titulo}</h1>
      <p>Plataforma: {game.plataforma}</p>
      <p>Género: {game.genero}</p>
      <p>Progreso: {game.progreso}</p>
      <p>Calificación: {game.calificacion}</p>
      <p>Agregado: {game.fechaAgregado}</p>

      <h3>Reseñas</h3>
      {reviews.length === 0 && <p>No hay reseñas aún.</p>}
      <ul>
        {reviews.map((r, i) => (
          <li key={i}>
            {r}
            <button onClick={() => deleteReview(i)} style={{ marginLeft: "10px" }}>Eliminar</button>
          </li>
        ))}
      </ul>

      <ReviewForm addReview={addReview} />
    </div>
  );
}
