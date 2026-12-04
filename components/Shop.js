import Icon from "./Icon";
import PixelSprite from "./PixelSprite";
import { ACCESSORIES, PALETTE, trimRows } from "@/lib/sprites";
import { SHOP_ITEMS } from "@/lib/shop";

export default function Shop({ coins, owned, accessory, onBuy, onEquip, onClose }) {
  const treats = SHOP_ITEMS.filter((i) => i.type === "treat");
  const accs = SHOP_ITEMS.filter((i) => i.type === "accessory");

  return (
    <div className="modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="window shop" onClick={(e) => e.stopPropagation()}>
        <div className="window-title yellow">
          <span>TIENDA</span>
          <button className="close" onClick={onClose} aria-label="Cerrar">X</button>
        </div>
        <div className="window-body">
          <p className="wallet"><Icon name="coin" size={26} /> {coins} monedas</p>

          <h3>PREMIOS</h3>
          <div className="shop-grid">
            {treats.map((it) => (
              <div key={it.id} className="shop-item">
                <Icon name={it.icon} size={38} />
                <strong>{it.name}</strong>
                <small>{it.desc}</small>
                <button className="btn small yellow" disabled={coins < it.cost} onClick={() => onBuy(it)}>
                  <Icon name="coin" size={14} /> {it.cost}
                </button>
              </div>
            ))}
          </div>

          <h3>ACCESORIOS</h3>
          <div className="shop-grid">
            {accs.map((it) => {
              const has = owned.includes(it.id);
              const worn = accessory === it.id;
              return (
                <div key={it.id} className={`shop-item ${worn ? "worn" : ""}`}>
                  <PixelSprite rows={trimRows(ACCESSORIES[it.id].rows)} palette={PALETTE} size={46} />
                  <strong>{it.name}</strong>
                  <small>{it.desc}</small>
                  {has ? (
                    <button className={`btn small ${worn ? "pink" : "green"}`} onClick={() => onEquip(it.id)}>
                      {worn ? "QUITAR" : "PONER"}
                    </button>
                  ) : (
                    <button className="btn small yellow" disabled={coins < it.cost} onClick={() => onBuy(it)}>
                      <Icon name="coin" size={14} /> {it.cost}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
