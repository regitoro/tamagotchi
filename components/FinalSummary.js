const REASONS = {
  food: "No recibió comida cuando la pidió (2 solicitudes ignoradas).",
  overfeed: "Recibió demasiada comida seguida (3 excesos).",
};

function getVerdict(happiness) {
  if (happiness >= 70) return "¡Excelente trabajo!";
  if (happiness >= 40) return "¡Buen intento! Puedes cuidarla aún mejor.";
  return "Tu mascota necesita más cuidados.";
}

export default function FinalSummary({ name, pet, happiness, stats, ghost, onRestart }) {
  if (ghost) {
    return (
      <main className="center">
        <div className="card summary">
          <div className="pet-face">👻</div>
          <h2>{name}</h2>
          <p>Tu mascota se convirtió en fantasma.</p>
          <p><strong>Motivo:</strong><br />{REASONS[ghost.reason]}</p>
          <p><strong>Tiempo sobrevivido:</strong><br />{ghost.hour} horas</p>
          <button className="btn" onClick={onRestart}>FINALIZAR</button>
        </div>
      </main>
    );
  }

  return (
    <main className="center">
      <div className="card summary">
        <h1>RESUMEN DEL DÍA</h1>
        <div className="pet-face">{happiness >= 40 ? "😊" : "😢"}</div>
        <h2>{name}</h2>
        <div className="summary-list">
          <p>❤️ Felicidad: {happiness}%</p>
          <p>🍖 Hambre: {pet.hunger}%</p>
          <p>🎮 Diversión: {pet.fun}%</p>
          <p>🚽 Higiene: {pet.hygiene}%</p>
          <hr />
          <p>Veces alimentada: {stats.feedCount}</p>
          <p>Veces que jugó: {stats.playCount}</p>
          <p>Veces que fue al baño: {stats.bathroomCount}</p>
          <p>Eventos atendidos: {stats.eventsHandled}</p>
          <p>¿Se convirtió en fantasma? No</p>
        </div>
        <p><strong>{getVerdict(happiness)}</strong></p>
        <button className="btn" onClick={onRestart}>JUGAR DE NUEVO</button>
      </div>
    </main>
  );
}