export default function Clock({ hour }) {
  const h = Math.min(hour, 24);
  return (
    <div className="card clock">
      <small>HORA SIMULADA</small>
      <strong>{String(h).padStart(2, "0")}:00</strong>
      <div className="day-bar">
        <div style={{ width: `${(h / 24) * 100}%` }} />
      </div>
      <small>Día 1 / 1</small>
    </div>
  );
}