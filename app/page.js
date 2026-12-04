"use client";
import { useState, useEffect, useRef } from "react";
import StartScreen from "@/components/StartScreen";
import Clock from "@/components/Clock";
import Pet from "@/components/Pet";
import StatusBars from "@/components/StatusBars";
import ActionButtons from "@/components/ActionButtons";
import FinalSummary from "@/components/FinalSummary";
import MiniGame from "@/components/MiniGame";
import Shop from "@/components/Shop";
import Icon from "@/components/Icon";
import { sfx, setMuted as setSfxMuted } from "@/lib/sound";

const HOUR_MS = 6000; // 6 s reales = 1 hora simulada
const clamp = (v) => Math.max(0, Math.min(100, v));
const isNight = (h) => h < 6 || h >= 20;
const POOP_SLOTS = [8, 20, 72, 84];

const ACTIONS = {
  feed: { stat: "hunger", amount: 25, bonus: 5, count: "feedCount", message: "¡Ñam ñam! Qué rica croqueta.", anim: "eat" },
  play: { stat: "fun", amount: 30, bonus: 8, energy: -8, count: "playCount", message: "¡Guau! ¡Atrapó la pelota!", anim: "play" },
  bath: { stat: "hygiene", amount: 30, bonus: 5, count: "bathroomCount", message: "¡Splash! Quedó rechinando de limpio.", anim: "bath" },
};

const EVENT_TYPES = [
  { type: "play", icon: "ball", message: "¡Quiero jugar!" },
  { type: "bath", icon: "bubbles", message: "¡Necesito un baño!" },
  { type: "pet", icon: "heart", message: "¡Acaríciame!" },
  { type: "game", icon: "gamepad", message: "¡Juguemos al minijuego!" },
  { type: "sleep", icon: "moon", message: "Tengo sueñito...", nightOnly: true },
];

function getStatusMessage(pet, happiness, sleeping, name) {
  if (sleeping) return `Shhh... ${name} está soñando con huesos.`;
  if (pet.hunger < 30) return "Tengo mucha hambre...";
  if (pet.energy < 25) return "Estoy muy cansado... quiero dormir.";
  if (pet.fun < 30) return "Estoy aburrido...";
  if (pet.hygiene < 30) return "Necesito un baño...";
  if (happiness >= 80) return "¡Estoy muy feliz! ¡Guau guau!";
  if (happiness < 40) return "No me siento muy bien...";
  return `${name} mueve la colita. Haz clic en él para acariciarlo.`;
}

function Game({ onRestart }) {
  const [setup, setSetup] = useState(null); // { name, coat }
  const [hour, setHour] = useState(0);
  const [pet, setPet] = useState({ hunger: 100, fun: 100, hygiene: 100, energy: 100, isGhost: false });
  const [bonus, setBonus] = useState(0);
  const [stats, setStats] = useState({
    feedCount: 0,
    playCount: 0,
    bathroomCount: 0,
    eventsHandled: 0,
    ignoredFoodRequests: 0,
    overfeedingCount: 0,
    petCount: 0,
    minigames: 0,
    minigameBest: 0,
    coinsEarned: 0,
    poopsCleaned: 0,
    sleeps: 0,
  });
  const [feedsInPeriod, setFeedsInPeriod] = useState(0);
  const [ghost, setGhost] = useState(null);
  const [event, setEvent] = useState(null);
  const [nextEventHour, setNextEventHour] = useState(() => 1 + Math.floor(Math.random() * 3));
  const [message, setMessage] = useState("");
  const [coins, setCoins] = useState(10);
  const [sleeping, setSleeping] = useState(false);
  const [poops, setPoops] = useState([]);
  const [owned, setOwned] = useState([]);
  const [accessory, setAccessory] = useState(null);
  const [modal, setModal] = useState(null); // null | "shop" | "minigame"
  const [anim, setAnim] = useState(null);
  const [muted, setMuted] = useState(false);
  const animTimer = useRef(null);
  const lastPet = useRef(0);

  const started = setup !== null;
  const name = setup?.name ?? "";
  const finished = hour >= 24;
  const over = finished || pet.isGhost;
  const night = isNight(hour);
  const happiness = clamp(Math.round((pet.hunger + pet.fun + pet.hygiene + pet.energy) / 4) + bonus);
  const foodRequest = started && !over && feedsInPeriod === 0;

  useEffect(() => setSfxMuted(muted), [muted]);
  useEffect(() => () => clearTimeout(animTimer.current), []);
  useEffect(() => {
    if (finished && !pet.isGhost) sfx("win");
  }, [finished]);

  function playAnim(type, ms = 1600) {
    clearTimeout(animTimer.current);
    setAnim(type);
    animTimer.current = setTimeout(() => setAnim(null), ms);
  }

  function earn(n) {
    if (n <= 0) return;
    setCoins((c) => c + n);
    setStats((s) => ({ ...s, coinsEarned: s.coinsEarned + n }));
  }

  function becomeGhost(reason, atHour) {
    setPet((p) => ({ ...p, isGhost: true }));
    setGhost({ reason, hour: atHour });
    setEvent(null);
    setModal(null);
    setSleeping(false);
    sfx("ghost");
  }

  // Si hay una petición activa de alguno de estos tipos, se marca como atendida.
  function resolveEvent(types) {
    if (!event || !types.includes(event.type)) return false;
    setEvent(null);
    setStats((s) => ({ ...s, eventsHandled: s.eventsHandled + 1 }));
    earn(3);
    return true;
  }

  // El reloj avanza solo mientras no haya una ventana abierta (tienda / minijuego)
  useEffect(() => {
    if (!started || over || modal) return;
    const id = setInterval(() => setHour((h) => h + 1), HOUR_MS);
    return () => clearInterval(id);
  }, [started, over, modal]);

  // Todo lo que pasa cada hora simulada
  useEffect(() => {
    if (hour === 0 || pet.isGhost) return;

    // 1. Desgaste de indicadores (las popós ensucian más rápido)
    const dirt = poops.length * 2;
    const np = sleeping
      ? { ...pet, hunger: clamp(pet.hunger - 3), hygiene: clamp(pet.hygiene - 2 - dirt), energy: clamp(pet.energy + 20) }
      : {
          ...pet,
          hunger: clamp(pet.hunger - 5),
          fun: clamp(pet.fun - 3),
          hygiene: clamp(pet.hygiene - 4 - dirt),
          energy: clamp(pet.energy - (isNight(hour) ? 6 : 4)),
        };
    setPet(np);
    setBonus((b) => Math.max(0, b - 3));

    // 2. Sueño automático
    let msg = "";
    if (sleeping && np.energy >= 100) {
      setSleeping(false);
      msg = `¡${name} despertó lleno de energía!`;
      sfx("wake");
    } else if (!sleeping && np.energy <= 0) {
      setSleeping(true);
      msg = `${name} se quedó dormido de cansancio...`;
      sfx("sleep");
    }
    setMessage(msg);
    if (hour >= 24) return;

    // 3. Monedas por tener al perrito feliz y popós aleatorias
    if (!sleeping && happiness >= 60) earn(1);
    if (!sleeping && poops.length < POOP_SLOTS.length && Math.random() < 0.25) {
      const free = POOP_SLOTS.filter((x) => !poops.some((p) => p.x === x));
      const x = free[Math.floor(Math.random() * free.length)];
      setPoops((ps) => [...ps, { id: Date.now(), x }]);
    }

    // 4. Fin de cada periodo de 6 horas (06:00, 12:00, 18:00)
    if (hour % 6 === 0) {
      const ignored = feedsInPeriod === 0 ? stats.ignoredFoodRequests + 1 : stats.ignoredFoodRequests;
      setStats((s) => ({ ...s, ignoredFoodRequests: ignored, overfeedingCount: 0 }));
      setFeedsInPeriod(0);
      if (ignored >= 2) return becomeGhost("food", hour);
    }

    // 5. Peticiones aleatorias: una a la vez, duran 3 horas
    let current = event;
    if (current && hour - current.startHour >= 3) {
      setEvent(null);
      current = null;
    }
    if (!current && !sleeping && hour >= nextEventHour) {
      const pool = EVENT_TYPES.filter((e) => !e.nightOnly || isNight(hour));
      const pick = pool[Math.floor(Math.random() * pool.length)];
      setEvent({ id: Date.now(), ...pick, startHour: hour });
      setNextEventHour(hour + 2 + Math.floor(Math.random() * 3));
      sfx("event");
    }
  }, [hour]);

  function act(type) {
    if (over || sleeping) return;
    const a = ACTIONS[type];

    if (type === "play" && pet.energy < 10) {
      sfx("bad");
      return setMessage(`${name} está muy cansado para jugar... Déjalo dormir.`);
    }

    let overCount = stats.overfeedingCount;
    let msg = a.message;

    if (type === "feed") {
      const feeds = feedsInPeriod + 1;
      setFeedsInPeriod(feeds);
      if (feeds > 1) {
        overCount += 1;
        msg = "¡Ya comí mucho! No me des más comida.";
      }
    }

    if (type === "bath" && poops.length) {
      const n = poops.length;
      setPoops([]);
      setStats((s) => ({ ...s, poopsCleaned: s.poopsCleaned + n }));
      msg = `¡Splash! Baño listo y ${n} popó${n > 1 ? "s" : ""} limpiada${n > 1 ? "s" : ""}.`;
    }

    if (resolveEvent([type])) msg = "¡Gracias! Eso era justo lo que quería. +3 monedas";

    setPet((p) => ({ ...p, [a.stat]: clamp(p[a.stat] + a.amount), energy: clamp(p.energy + (a.energy || 0)) }));
    setBonus((b) => Math.min(20, b + a.bonus));
    setStats((s) => ({
      ...s,
      [a.count]: s[a.count] + 1,
      overfeedingCount: type === "feed" ? overCount : s.overfeedingCount,
    }));

    if (overCount >= 3) return becomeGhost("overfeed", hour);
    sfx(overCount > stats.overfeedingCount ? "bad" : type);
    playAnim(a.anim);
    setMessage(msg);
  }

  function toggleSleep() {
    if (over) return;
    if (sleeping) {
      setSleeping(false);
      sfx("wake");
      if (pet.energy < 50) {
        setBonus((b) => Math.max(0, b - 5));
        return setMessage(`${name} despertó de malas... aún tenía sueño.`);
      }
      return setMessage(`¡Buenos días, ${name}!`);
    }
    if (pet.energy >= 90) {
      sfx("bad");
      return setMessage(`${name} no tiene sueño todavía.`);
    }
    setSleeping(true);
    setAnim(null);
    setStats((s) => ({ ...s, sleeps: s.sleeps + 1 }));
    const handled = resolveEvent(["sleep"]);
    sfx("sleep");
    setMessage(handled ? "¡Gracias! Justo tenía sueñito. +3 monedas" : `Buenas noches, ${name}...`);
  }

  function petDog() {
    if (over) return;
    if (sleeping) return setMessage(`Shhh... no despiertes a ${name}.`);
    const now = Date.now();
    if (now - lastPet.current < 1200) return;
    lastPet.current = now;
    setPet((p) => ({ ...p, fun: clamp(p.fun + 3) }));
    setBonus((b) => Math.min(20, b + 3));
    setStats((s) => ({ ...s, petCount: s.petCount + 1 }));
    const handled = resolveEvent(["pet"]);
    sfx("pet");
    playAnim("pet", 900);
    setMessage(handled ? "¡Gracias! Me encantan los apapachos. +3 monedas" : `¡A ${name} le encantan tus caricias!`);
  }

  function openGame() {
    if (over || sleeping) return;
    if (pet.energy < 15) {
      sfx("bad");
      return setMessage(`${name} está muy cansado para el minijuego.`);
    }
    sfx("click");
    setModal("minigame");
  }

  function finishGame(score) {
    setModal(null);
    setPet((p) => ({ ...p, fun: clamp(p.fun + Math.min(45, 10 + score * 2)), energy: clamp(p.energy - 12) }));
    setBonus((b) => Math.min(20, b + Math.min(10, score)));
    setStats((s) => ({ ...s, minigames: s.minigames + 1, minigameBest: Math.max(s.minigameBest, score) }));
    earn(score);
    const handled = resolveEvent(["game", "play"]);
    sfx("coin");
    playAnim("play");
    setMessage(`¡${name} juntó ${score} puntos! +${score} monedas${handled ? " y +3 por atender su petición" : ""}.`);
  }

  function buy(item) {
    if (coins < item.cost) return sfx("bad");
    setCoins((c) => c - item.cost);
    sfx("coin");
    if (item.type === "accessory") {
      setOwned((o) => [...o, item.id]);
      setAccessory(item.id);
      return setMessage(`¡${name} estrena: ${item.name}!`);
    }
    setPet((p) => {
      const n = { ...p };
      for (const [k, v] of Object.entries(item.effect)) n[k] = clamp(n[k] + v);
      return n;
    });
    playAnim(item.anim);
    setMessage(`${name} disfrutó: ${item.name}.`);
  }

  function equip(id) {
    sfx("click");
    setAccessory((a) => (a === id ? null : id));
  }

  function handleAction(key) {
    if (key === "sleep") return toggleSleep();
    if (key === "game") return openGame();
    if (key === "shop") {
      if (over || sleeping) return;
      sfx("click");
      return setModal("shop");
    }
    act(key);
  }

  // Atajos de teclado 1-6 (se vuelve a enlazar en cada render para usar el estado actual)
  useEffect(() => {
    if (!started || over || modal) return;
    const keys = ["feed", "play", "bath", "sleep", "game", "shop"];
    const onKey = (e) => {
      const i = Number(e.key) - 1;
      if (i >= 0 && i < keys.length && !(sleeping && keys[i] !== "sleep")) handleAction(keys[i]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!started) return <StartScreen onStart={setSetup} />;

  if (over) {
    return (
      <FinalSummary
        name={name}
        pet={pet}
        happiness={happiness}
        stats={stats}
        ghost={ghost}
        coat={setup.coat}
        accessory={accessory}
        owned={owned}
        onRestart={onRestart}
      />
    );
  }

  return (
    <main className="game">
      <header className="hud">
        <div className="hud-box hud-name">
          <Icon name="heart" size={22} />
          <span>{name}</span>
        </div>
        <Clock hour={hour} />
        <div className="hud-box hud-coins">
          <Icon name="coin" size={24} />
          <span>{coins}</span>
        </div>
        <button className="hud-box hud-mute" onClick={() => setMuted((m) => !m)} aria-pressed={!muted}>
          {muted ? "SONIDO: NO" : "SONIDO: SÍ"}
        </button>
      </header>

      <section className="device">
        <div className="device-top">
          <span className="brand">PIXEL·PUP</span>
          <span className="leds"><i /><i /><i /></span>
        </div>
        <div className="device-body">
          <Pet
            name={name}
            pet={pet}
            happiness={happiness}
            coat={setup.coat}
            accessory={accessory}
            sleeping={sleeping}
            night={night}
            poops={poops}
            anim={anim}
            event={event}
            foodRequest={foodRequest}
            onPet={petDog}
          />
          <StatusBars pet={pet} happiness={happiness} />
        </div>
        <ActionButtons onAct={handleAction} sleeping={sleeping} />
      </section>

      <div className="dialog" aria-live="polite">
        <p>{message || getStatusMessage(pet, happiness, sleeping, name)}</p>
        <span className="dialog-arrow" />
      </div>

      {modal === "shop" && (
        <Shop
          coins={coins}
          owned={owned}
          accessory={accessory}
          onBuy={buy}
          onEquip={equip}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "minigame" && <MiniGame name={name} onFinish={finishGame} onCancel={() => setModal(null)} />}
    </main>
  );
}

export default function Home() {
  const [gameId, setGameId] = useState(0);
  // Cambiar la key reinicia todo el juego desde cero
  return <Game key={gameId} onRestart={() => setGameId((g) => g + 1)} />;
}
