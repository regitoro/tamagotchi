"use client";
import { useEffect, useState } from "react";
import Dog from "./Dog";
import { COATS } from "@/lib/sprites";
import { sfx } from "@/lib/sound";

export default function StartScreen({ onStart }) {
  const [text, setText] = useState("");
  const [coat, setCoat] = useState("caramelo");
  const [error, setError] = useState("");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 350);
    return () => clearInterval(id);
  }, []);

  function submit(e) {
    e.preventDefault();
    if (!text.trim()) {
      sfx("bad");
      return setError("Escribe un nombre para tu perrito.");
    }
    sfx("win");
    onStart({ name: text.trim(), coat });
  }

  return (
    <main className="center">
      <div className="start-wrap">
        <h1 className="title">TAMAGOTCHI</h1>
        <p className="subtitle">★ PIXEL PUP ★</p>

        <form className="window start" onSubmit={submit}>
          <div className="window-title">
            <span>NUEVA PARTIDA</span>
          </div>
          <div className="window-body">
            <div className="start-dog">
              <Dog coat={coat} mood="happy" frame={tick % 2} blink={tick % 9 === 0} size={150} />
            </div>
            <p>Cuida a tu perrito durante un día completo (24 horas).</p>

            <span className="label">ELIGE SU PELAJE</span>
            <div className="coats">
              {Object.entries(COATS).map(([id, c]) => (
                <button
                  type="button"
                  key={id}
                  className={`coat ${coat === id ? "selected" : ""}`}
                  aria-pressed={coat === id}
                  onClick={() => { setCoat(id); sfx("click"); }}
                >
                  <Dog coat={id} size={46} />
                  <span>{c.label}</span>
                </button>
              ))}
            </div>

            <label className="label" htmlFor="name">¿CÓMO SE LLAMARÁ?</label>
            <input
              id="name"
              value={text}
              onChange={(e) => { setText(e.target.value); setError(""); }}
              placeholder="Escribe un nombre"
              maxLength={12}
              autoComplete="off"
            />
            {error && <p className="error">{error}</p>}
            <button className="btn pink big" type="submit">COMENZAR ▶</button>
            <small className="hint">Tip: usa las teclas 1-6 y haz clic en el perrito para acariciarlo.</small>
          </div>
        </form>
      </div>
    </main>
  );
}
