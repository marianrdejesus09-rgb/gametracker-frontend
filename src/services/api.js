const API_URL = "https://gametracker-backend.onrender.com/api/games";

// Obtener todos los juegos
export async function fetchGames() {
  const res = await fetch(API_URL);
  const data = await res.json();
  return data;
}

// Agregar un nuevo juego
export async function createGame(game) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(game),
  });

  return await res.json();
}

// Editar un juego
export async function updateGame(id, game) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(game),
  });

  return await res.json();
}

// Eliminar un juego
export async function deleteGame(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  return await res.json();
}
