const BARS = [
  { key: "hunger", label: "🍖 Hambre" },
  { key: "fun", label: "🎮 Diversión" },
  { key: "hygiene", label: "🚽 Higiene" },
  { key: "happiness", label: "❤️ Felicidad" },
];

export default function StatusBars({ pet, happiness }) {
  const values = { ...pet, happiness };
  return (
    <div className="card bars">
      {BARS.map((b) => {
        const v = values[b.key];
        const level = v < 30 ? "low" : v < 60 ? "mid" : "high";
        return (
          <div key={b.key} className="bar-row">
            <span>{b.label}</span>
            <div className="bar">
              <div className={`bar-fill ${level}`} style={{ width: `${v}%` }} />
            </div>
            <span>{v}%</span>
          </div>
        );
      })}
    </div>
  );
}