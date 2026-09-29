"use client";
import { useState, useEffect } from "react";
import StartScreen from "@/components/StartScreen";
import Clock from "@/components/Clock";
import Pet from "@/components/Pet";
import StatusBars from "@/components/StatusBars";
import ActionButtons from "@/components/ActionButtons";
import EventMessage from "@/components/EventMessage";
import FinalSummary from "@/components/FinalSummary";

const clamp = (v) => Math.max(0, Math.min(100, v));

const ACTIONS = {
  feed: { stat: "hunger", amount: 25, bonus: 5, count: "feedCount", message: "🍖 ¡Ñam! La mascota está comiendo." },
  play: { stat: "fun", amount: 30, bonus: 8, count: "playCount", message: "🎮 ¡Qué divertido! La mascota está jugando contigo." },
  bath: { stat: "hygiene", amount: 30, bonus: 5, count: "bathroomCount", message: "🚽 ¡Listo! La mascota está limpia." },
};

const EVENT_TYPES = [
  { type: "play", message: "🎮 ¡Quiero jugar!" },
  { type: "bath", message: "🚽 ¡Necesito ir al baño!" },
];

function getStatusMessage(pet, happiness) {
  if (pet.hunger < 30) return "🍖 Tengo mucha hambre...";
  if (pet.fun < 30) return "🎮 Estoy aburrida...";
  if (pet.hygiene < 30) return "🚽 Necesito ir al baño...";
  if (happiness >= 80) return "😊 ¡Estoy muy feliz!";
  if (happiness < 40) return "😢 No me siento muy bien...";
  return "";
}

function Game({ onRestart }) {
  const [name, setName] = useState("");
  const [hour, setHour] = useState(0);
  const [pet, setPet] = useState({ hunger: 100, fun: 100, hygiene: 100, isGhost: false });
  const [bonus, setBonus] = useState(0);
  const [stats, setStats] = useState({
    feedCount: 0,
    playCount: 0,
    bathroomCount: 0,
    eventsHandled: 0,
    ignoredFoodRequests: 0,
    overfeedingCount: 0,
  });
  const [feedsInPeriod, setFeedsInPeriod] = useState(0);
  const [ghost, setGhost] = useState(null);
  const [event, setEvent] = useState(null);
  const [nextEventHour, setNextEventHour] = useState(() => 1 + Math.floor(Math.random() * 3));
  const [message, setMessage] = useState("");

  const started = name !== "";
  const finished = hour >= 24;
  const happiness = clamp(Math.round((pet.hunger + pet.fun + pet.hygiene) / 3) + bonus);
  const foodRequest = started && !finished && !pet.isGhost && feedsInPeriod === 0;

  function becomeGhost(reason, atHour) {
    setPet((p) => ({ ...p, isGhost: true }));
    setGhost({ reason, hour: atHour });
    setEvent(null);
  }

  // Un solo intervalo: 6 s reales = 1 hora simulada
  useEffect(() => {
    if (!started || finished || pet.isGhost) return;
    const id = setInterval(() => {
      setHour((h) => h + 1);
      setPet((p) => ({
        ...p,
        hunger: clamp(p.hunger - 5),
        fun: clamp(p.fun - 3),
        hygiene: clamp(p.hygiene - 4),
      }));
      setBonus((b) => Math.max(0, b - 3));
      setMessage("");
    }, 6000);
    return () => clearInterval(id);
  }, [started, finished, pet.isGhost]);

  // Fin de cada periodo de 6 horas (06:00, 12:00, 18:00). A las 24:00 el día termina.
  useEffect(() => {
    if (hour === 0 || hour % 6 !== 0 || hour >= 24) return;
    const ignored = feedsInPeriod === 0 ? stats.ignoredFoodRequests + 1 : stats.ignoredFoodRequests;
    setStats((s) => ({ ...s, ignoredFoodRequests: ignored, overfeedingCount: 0 }));
    setFeedsInPeriod(0);
    if (ignored >= 2) becomeGhost("food", hour);
  }, [hour]);

  // Eventos aleatorios: uno a la vez, con hora programada
  useEffect(() => {
    if (!started || hour === 0) return;
    if (finished || pet.isGhost) {
      setEvent(null);
      return;
    }
    if (event && hour - event.startHour >= 3) setEvent(null);
    if (!event && hour >= nextEventHour) {
      const pick = EVENT_TYPES[Math.floor(Math.random() * EVENT_TYPES.length)];
      setEvent({ id: Date.now(), ...pick, active: true, startHour: hour });
      setNextEventHour(hour + 2 + Math.floor(Math.random() * 3));
    }
  }, [hour]);

  function act(type) {
    if (finished || pet.isGhost) return;
    const a = ACTIONS[type];
    let over = stats.overfeedingCount;
    let msg = a.message;

    if (type === "feed") {
      const feeds = feedsInPeriod + 1;
      setFeedsInPeriod(feeds);
      if (feeds > 1) {
        over += 1;
        msg = "🤢 ¡Ya comí mucho! No me des más comida.";
      }
    }

    const handled = event && event.active && event.type === type;
    if (handled) {
      setEvent(null);
      msg = "✅ ¡Gracias! Eso era justo lo que quería.";
    }

    setPet((p) => ({ ...p, [a.stat]: clamp(p[a.stat] + a.amount) }));
    setBonus((b) => Math.min(20, b + a.bonus));
    setStats((s) => ({
      ...s,
      [a.count]: s[a.count] + 1,
      eventsHandled: s.eventsHandled + (handled ? 1 : 0),
      overfeedingCount: type === "feed" ? over : s.overfeedingCount,
    }));

    if (over >= 3) return becomeGhost("overfeed", hour);
    setMessage(msg);
  }

  if (!started) return <StartScreen onStart={setName} />;

  if (finished || pet.isGhost) {
    return (
      <FinalSummary
        name={name}
        pet={pet}
        happiness={happiness}
        stats={stats}
        ghost={ghost}
        onRestart={onRestart}
      />
    );
  }

  return (
    <main className="game">
      <Clock hour={hour} />
      <div className="layout">
        <Pet name={name} pet={pet} happiness={happiness} />
        <StatusBars pet={pet} happiness={happiness} />
      </div>
      <ActionButtons onAct={act} disabled={false} />

      {foodRequest && <div className="card alert">🍖 ¡Tengo hambre! Necesito comer.</div>}
      <EventMessage event={event} />

      <div className="card message">{message || getStatusMessage(pet, happiness) || "\u00A0"}</div>
    </main>
  );
}

export default function Home() {
  const [gameId, setGameId] = useState(0);
  // Cambiar la key reinicia todo el juego desde cero
  return <Game key={gameId} onRestart={() => setGameId((g) => g + 1)} />;
}