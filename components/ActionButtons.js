export default function ActionButtons({ onAct, disabled }) {
  return (
    <div className="actions">
      <button className="btn feed" disabled={disabled} onClick={() => onAct("feed")}>
        <span className="ico">🍖</span>ALIMENTAR
      </button>
      <button className="btn play" disabled={disabled} onClick={() => onAct("play")}>
        <span className="ico">🎮</span>JUGAR
      </button>
      <button className="btn bath" disabled={disabled} onClick={() => onAct("bath")}>
        <span className="ico">🚽</span>BAÑO
      </button>
    </div>
  );
}