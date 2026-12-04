import Icon from "./Icon";

const BARS = [
  { key: "hunger", label: "HAMBRE", icon: "meat" },
  { key: "fun", label: "DIVERSIÓN", icon: "ball" },
  { key: "hygiene", label: "HIGIENE", icon: "bubbles" },
  { key: "energy", label: "ENERGÍA", icon: "moon" },
  { key: "happiness", label: "FELICIDAD", icon: "heart" },
];

export default function StatusBars({ pet, happiness }) {
  const values = { ...pet, happiness };
  return (
    <div className="panel bars">
      {BARS.map((b) => {
        const v = values[b.key];
        const filled = Math.ceil(v / 10);
        const level = v < 30 ? "low" : v < 60 ? "mid" : "high";
        return (
          <div key={b.key} className={`bar-row ${level}`}>
            <Icon name={b.icon} size={26} />
            <div className="bar-info">
              <div className="bar-label">
                <span>{b.label}</span>
                <span>{v}%</span>
              </div>
              <div className="segs" role="meter" aria-label={b.label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
                {Array.from({ length: 10 }, (_, i) => (
                  <i key={i} className={i < filled ? "on" : ""} />
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
