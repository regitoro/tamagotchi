"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { sfx } from "@/lib/sound";

const DURATION = 15;
const POINTS = { bone: 1, goldbone: 3, poop: -2 };

export default function MiniGame({ name, onFinish, onCancel }) {
  const [phase, setPhase] = useState("intro"); // intro | playing | done
  const [cells, setCells] = useState(() => Array(9).fill(null));
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(DURATION);
  const [pops, setPops] = useState([]);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    if (phase !== "playing") return;
    const clock = setInterval(() => setTime((t) => t - 1), 1000);
    const spawner = setInterval(() => {
      const id = Math.random();
      const r = Math.random();
      const kind = r < 0.12 ? "goldbone" : r < 0.36 ? "poop" : "bone";
      setCells((cs) => {
        const free = [];
        cs.forEach((c, i) => { if (!c) free.push(i); });
        if (!free.length) return cs;
        const next = [...cs];
        next[free[Math.floor(Math.random() * free.length)]] = { id, kind };
        return next;
      });
      const t = setTimeout(
        () => setCells((cs) => cs.map((c) => (c && c.id === id ? null : c))),
        kind === "goldbone" ? 700 : 1050
      );
      timers.current.push(t);
    }, 520);
    return () => {
      clearInterval(clock);
      clearInterval(spawner);
    };
  }, [phase]);

  useEffect(() => {
    if (phase === "playing" && time <= 0) {
      setPhase("done");
      setCells(Array(9).fill(null));
      sfx("win");
    }
  }, [time, phase]);

  function hit(i) {
    const c = cells[i];
    if (!c || phase !== "playing") return;
    const pts = POINTS[c.kind];
    setScore((s) => Math.max(0, s + pts));
    sfx(pts > 0 ? "hit" : "bad");
    setCells((cs) => cs.map((x, j) => (j === i ? null : x)));
    const pid = Math.random();
    setPops((p) => [...p, { id: pid, i, pts }]);
    timers.current.push(setTimeout(() => setPops((p) => p.filter((x) => x.id !== pid)), 600));
  }

  return (
    <div className="modal" role="dialog" aria-modal="true">
      <div className="window minigame">
        <div className="window-title purple">
          <span>ATRAPA HUESOS</span>
          {phase === "intro" && (
            <button className="close" onClick={onCancel} aria-label="Cerrar">X</button>
          )}
        </div>
        <div className="window-body">
          {phase === "intro" && (
            <div className="mg-intro">
              <p>¡Ayuda a {name} a juntar huesos! Haz clic en ellos antes de que desaparezcan.</p>
              <ul className="mg-legend">
                <li><Icon name="bone" size={30} /> +1</li>
                <li><Icon name="goldbone" size={30} /> +3</li>
                <li><Icon name="poop" size={26} /> -2</li>
              </ul>
              <button className="btn green big" onClick={() => { sfx("click"); setPhase("playing"); }}>¡A JUGAR!</button>
            </div>
          )}

          {phase !== "intro" && (
            <>
              <div className="mg-hud">
                <span>PUNTOS: {score}</span>
                <span className={time <= 5 ? "hurry" : ""}>TIEMPO: {Math.max(0, time)}</span>
              </div>
              <div className="mg-time">
                <div style={{ width: `${(Math.max(0, time) / DURATION) * 100}%` }} />
              </div>
              <div className="mg-grid">
                {cells.map((c, i) => (
                  <button key={i} className="hole" onClick={() => hit(i)} disabled={phase !== "playing"} aria-label={c ? c.kind : "vacío"}>
                    {c && <span className="pop-in" key={c.id}><Icon name={c.kind} size={c.kind === "poop" ? 40 : 54} /></span>}
                    {pops.filter((p) => p.i === i).map((p) => (
                      <b key={p.id} className={`pts ${p.pts > 0 ? "plus" : "minus"}`}>{p.pts > 0 ? `+${p.pts}` : p.pts}</b>
                    ))}
                  </button>
                ))}
              </div>
            </>
          )}

          {phase === "done" && (
            <div className="mg-done">
              <h3>¡TIEMPO!</h3>
              <p>Juntaste <strong>{score}</strong> puntos.</p>
              <button className="btn yellow big" onClick={() => onFinish(score)}>
                COBRAR +{score} <Icon name="coin" size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
