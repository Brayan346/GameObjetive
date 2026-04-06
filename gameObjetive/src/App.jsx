import { useState, useEffect } from "react";
import Juegos from "./componentes/Juegos";
import "./App.css";

function App() {
  const [juegos, setJuegos] = useState([]);

  // Cargar datos al iniciar
  useEffect(() => {
    const data = localStorage.getItem("juegos");
    if (data) {
      setJuegos(JSON.parse(data));
    }
  }, []);

  // Guardar cada vez que cambien
  useEffect(() => {
    localStorage.setItem("juegos", JSON.stringify(juegos));
  }, [juegos]);

  return (
    <div className="app">
      <h1>Mis Juegos 🎮</h1>
      <Juegos juegos={juegos} setJuegos={setJuegos} />
    </div>
  );
}

export default App;