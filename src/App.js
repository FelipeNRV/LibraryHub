import React, { useState, useEffect } from 'react';

function App() {
  const [tareas, setTareas] = useState([]);
  const [titulo, setTitulo] = useState('');

  useEffect(() => {
    cargarTareas();
  }, []);

  const cargarTareas = async () => {
    const datos = await window.db.listarTareas();
    setTareas(datos);
  };

  const handleAgregar = async () => {
    if (titulo === '') return;
    await window.db.crearTarea(titulo);
    setTitulo('');
    cargarTareas();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Mis Tareas</h1>
      <input
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Escribe una tarea"
      />
      <button onClick={handleAgregar}>Agregar</button>
      <ul>
        {tareas.map((t) => (
          <li key={t._id}>{t.titulo}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;