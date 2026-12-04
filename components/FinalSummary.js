import Dog from "./Dog";
import Icon from "./Icon";
import { ACHIEVEMENTS } from "@/lib/shop";

const REASONS = {
  food: "No recibió comida cuando la pidió (2 solicitudes ignoradas).",
  overfeed: "Recibió demasiada comida seguida (3 excesos).",
};

function getVerdict(happiness) {
  if (happiness >= 70) return "¡Excelente trabajo!";
  if (happiness >= 40) return "¡Buen intento! Puedes cuidarlo aún mejor.";
  return "Tu perrito necesita más cuidados.";
}

export default function FinalSummary({ name, pet, happiness, stats, ghost, coat, accessory, owned, onRestart }) {
  const ctx = { ...stats, happiness, ghost, owned };
  const mood = happiness >= 60 ? "happy" : happiness >= 40 ? "idle" : "sad";

  return (
    <main className="center">
      <div className={`window summary ${ghost ? "is-ghost" : ""}`}>
        <div className={`window-title ${ghost ? "purple" : "green"}`}>
          <span>{ghost ? "GAME OVER" : "RESUMEN DEL DÍA"}</span>
        </div>
        <div className="window-body">
          <div className={`summary-dog ${ghost ? "ghost-float" : ""}`}>
            <Dog coat={coat} mood={mood} accessory={accessory} ghost={!!ghost} size={150} />
          </div>
          <h2>{name}</h2>

          {ghost ? (
            <div className="summary-list">
              <p>Tu perrito se convirtió en fantasma.</p>
              <p><strong>Motivo:</strong> {REASONS[ghost.reason]}</p>
              <p><strong>Tiempo sobrevivido:</strong> {ghost.hour} horas</p>
            </div>
          ) : (
            <div className="summary-list">
              <p>❤ Felicidad: {happiness}%</p>
              <p>Hambre: {pet.hunger}% · Diversión: {pet.fun}%</p>
              <p>Higiene: {pet.hygiene}% · Energía: {pet.energy}%</p>
              <hr />
              <p>Veces alimentado: {stats.feedCount}</p>
              <p>Veces que jugó: {stats.playCount}</p>
              <p>Baños: {stats.bathroomCount} · Popós limpiadas: {stats.poopsCleaned}</p>
              <p>Caricias: {stats.petCount} · Siestas: {stats.sleeps}</p>
              <p>Minijuegos: {stats.minigames} (récord {stats.minigameBest})</p>
              <p>Peticiones atendidas: {stats.eventsHandled}</p>
              <p>Monedas ganadas: {stats.coinsEarned}</p>
              <p>¿Se convirtió en fantasma? No</p>
            </div>
          )}

          <h3>LOGROS</h3>
          <div className="achievements">
            {ACHIEVEMENTS.map((a) => {
              const ok = a.test(ctx);
              return (
                <div key={a.id} className={`achv ${ok ? "ok" : "locked"}`} title={a.desc}>
                  <Icon name="star" size={26} />
                  <div>
                    <strong>{a.name}</strong>
                    <small>{a.desc}</small>
                  </div>
                </div>
              );
            })}
          </div>

          {!ghost && <p className="verdict">{getVerdict(happiness)}</p>}
          <button className="btn pink big" onClick={onRestart}>{ghost ? "FINALIZAR" : "JUGAR DE NUEVO"}</button>
        </div>
      </div>
    </main>
  );
}
