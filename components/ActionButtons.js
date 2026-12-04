import Icon from "./Icon";

export default function ActionButtons({ onAct, sleeping }) {
  const buttons = [
    { key: "feed", label: "ALIMENTAR", icon: "meat", color: "orange" },
    { key: "play", label: "JUGAR", icon: "ball", color: "purple" },
    { key: "bath", label: "BAÑO", icon: "bubbles", color: "cyan" },
    { key: "sleep", label: sleeping ? "DESPERTAR" : "DORMIR", icon: sleeping ? "sun" : "moon", color: "navy" },
    { key: "game", label: "MINIJUEGO", icon: "gamepad", color: "green" },
    { key: "shop", label: "TIENDA", icon: "coin", color: "yellow" },
  ];

  return (
    <div className="actions">
      {buttons.map((b, i) => (
        <button
          key={b.key}
          className={`btn action ${b.color}`}
          disabled={sleeping && b.key !== "sleep"}
          onClick={() => onAct(b.key)}
        >
          <span className="key">{i + 1}</span>
          <Icon name={b.icon} size={34} />
          <span>{b.label}</span>
        </button>
      ))}
    </div>
  );
}
