import { useEffect, useState } from "react";

function App() {
  const [game, setGame] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/games/all")
      .then((res) => res.json())
      .then((data) => setGame(data[0]))
      .catch((err) => console.error(err));
  }, []);

  if (!game) return <div>Cargando...</div>;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{game.titulo}</h1>
      <p><strong>Género:</strong> {game.genero}</p>
      <p><strong>Plataforma:</strong> {game.plataforma}</p>
      <p><strong>Progreso:</strong> {game.progreso}</p>
      <p><strong>Calificación:</strong> {game.calificacion}</p>
      {game.imagen && <img src={game.imagen} alt={game.titulo} width="200" />}
    </div>
  );
}

export default App;
