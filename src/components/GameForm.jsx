import React, { useState } from "react";

const GameForm = ({ initialData = {}, onSave, onBack }) => {
  const [titulo, setTitulo] = useState(initialData.titulo || "");
  const [plataforma, setPlataforma] = useState(initialData.plataforma || "");
  const [genero, setGenero] = useState(initialData.genero || "");
  const [imagen, setImagen] = useState(initialData.imagen || "");
  const [progreso, setProgreso] = useState(initialData.progreso || "No iniciado");
  const [calificacion, setCalificacion] = useState(initialData.calificacion || 0);
  const [horas, setHoras] = useState(initialData.horas || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const gameData = { ...initialData, titulo, plataforma, genero, imagen, progreso, calificacion, horas };
    onSave(gameData);
    if (onBack) onBack();
    else {
      setTitulo(""); setPlataforma(""); setGenero(""); setImagen(""); setProgreso("No iniciado"); setCalificacion(0); setHoras(0);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ backgroundColor: "#2e0e4c", padding: "10px", margin: "10px", borderRadius: "10px" }}>
      <h3>{initialData.id ? "Editar Juego" : "Agregar Juego"}</h3>
      <input placeholder="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} required/>
      <input placeholder="Plataforma" value={plataforma} onChange={(e) => setPlataforma(e.target.value)} required/>
      <input placeholder="Género" value={genero} onChange={(e) => setGenero(e.target.value)} required/>
      <input placeholder="URL de imagen" value={imagen} onChange={(e) => setImagen(e.target.value)}/>
      <select value={progreso} onChange={(e) => setProgreso(e.target.value)}>
        <option>No iniciado</option>
        <option>En progreso</option>
        <option>Completado</option>
      </select>
      <input type="number" min="0" max="5" value={calificacion} onChange={(e) => setCalificacion(Number(e.target.value))} placeholder="Calificación"/>
      <input type="number" min="0" value={horas} onChange={(e) => setHoras(Number(e.target.value))} placeholder="Horas jugadas"/>
      <button type="submit">{initialData.id ? "Guardar cambios" : "Agregar juego"}</button>
      {onBack && <button type="button" onClick={onBack}>Cancelar</button>}
    </form>
  );
};

export default GameForm;
