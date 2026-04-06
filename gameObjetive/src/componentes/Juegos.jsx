function Juegos({ juegos, setJuegos }) {

  const agregarJuego = () => {
    const nombre = prompt("Nombre del juego:");
    if (!nombre) return;

    setJuegos([
      ...juegos,
      { id: Date.now(), nombre, subNotas: [] }
    ]);
  };

  const agregarSubNota = (juegoId) => {
    const texto = prompt("Nueva sub-nota:");
    if (!texto) return;

    setJuegos(juegos.map(j =>
      j.id === juegoId
        ? { ...j, subNotas: [...j.subNotas, { id: Date.now(), texto }] }
        : j
    ));
  };

  return (
    <div>
      <button onClick={agregarJuego}>+ Juego</button>

      {juegos.map(juego => (
        <div key={juego.id} className="card">
          <h2>{juego.nombre}</h2>

          <button onClick={() => agregarSubNota(juego.id)}>
            + Sub-nota
          </button>

          <ul>
            {juego.subNotas.map(sub => (
              <li key={sub.id}>{sub.texto}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Juegos;