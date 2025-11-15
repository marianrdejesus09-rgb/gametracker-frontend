import React, { useState } from "react";

const ReviewForm = () => {
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState("");

  const handleAddReview = () => {
    if (!newReview.trim()) return;
    setReviews([...reviews, newReview.trim()]);
    setNewReview("");
  };

  const handleDeleteReview = (index) => {
    setReviews(reviews.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h3>Reseñas</h3>
      <textarea
        rows="3"
        placeholder="Escribe tu reseña..."
        value={newReview}
        onChange={(e) => setNewReview(e.target.value)}
      />
      <button onClick={handleAddReview}>Agregar reseña</button>

      {reviews.map((review, i) => (
        <div key={i} className="review-item">
          {review}
          <button onClick={() => handleDeleteReview(i)}>Eliminar</button>
        </div>
      ))}
    </div>
  );
};

export default ReviewForm;
