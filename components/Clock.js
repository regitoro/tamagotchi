export default function Clock({ hour }) {
  const h = Math.min(hour, 24);
  const night = h < 6 || h >= 20;
  return (
    <div className="hud-box clock">
      <small>{night ? "☾ NOCHE" : "☀ DÍA"}</small>
      <strong>{String(h).padStart(2, "0")}:00</strong>
      <div className="day-segs" aria-label={`Hora ${h} de 24`}>
        {Array.from({ length: 24 }, (_, i) => (
          <i key={i} className={i < h ? "on" : ""} />
        ))}
      </div>
    </div>
  );
}
