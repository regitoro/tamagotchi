"use client";
import { useEffect, useState } from "react";
import Dog from "./Dog";
import Icon from "./Icon";

function getMood(pet, happiness, sleeping, anim) {
  if (sleeping) return { key: "sleep", text: "Durmiendo" };
  if (anim === "eat") return { key: "eat", text: "Comiendo" };
  if (anim === "play") return { key: "happy", text: "¡Jugando!" };
  if (anim === "bath") return { key: "happy", text: "Bañándose" };
  if (anim === "pet") return { key: "happy", text: "¡Feliz!" };
  if (pet.hunger < 30) return { key: "hungry", text: "Hambriento" };
  if (pet.energy < 25) return { key: "tired", text: "Cansado" };
  if (pet.hygiene < 30) return { key: "sad", text: "Sucio" };
  if (pet.fun < 30) return { key: "sad", text: "Aburrido" };
  if (happiness < 40) return { key: "sad", text: "Triste" };
  if (happiness >= 80) return { key: "happy", text: "¡Muy feliz!" };
  return { key: "idle", text: "Contento" };
}

export default function Pet({ name, pet, happiness, coat, accessory, sleeping, night, poops, anim, event, foodRequest, onPet }) {
  const [tick, setTick] = useState(0);
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 350);
    return () => clearInterval(id);
  }, []);

  const mood = getMood(pet, happiness, sleeping, anim);
  const dirty = pet.hygiene < 30 || poops.length >= 2;
  const fast = mood.key === "happy" || mood.key === "eat";
  const frame = fast ? tick % 2 : Math.floor(tick / 2) % 2;

  function handleClick() {
    if (!sleeping) {
      const id = Date.now() + Math.random();
      setHearts((h) => [...h, { id, x: 15 + Math.random() * 60 }]);
      setTimeout(() => setHearts((h) => h.filter((x) => x.id !== id)), 1000);
    }
    onPet();
  }

  return (
    <div className="screen-wrap">
      <div className={`screen ${night ? "night" : "day"} ${sleeping ? "is-sleeping" : ""}`}>
        <div className="sky-deco">
          {night ? (
            <Icon name="moon" size={40} className="moon" />
          ) : (
            <>
              <Icon name="sun" size={44} className="sun" />
              <Icon name="cloud" size={72} className="cloud c1" />
              <Icon name="cloud" size={54} className="cloud c2" />
            </>
          )}
        </div>
        <div className="ground" />

        <div className="lcd-name">
          <strong>{name}</strong>
          <span>{mood.text}</span>
        </div>

        {foodRequest && (
          <div className="alert-badge">
            <Icon name="meat" size={20} /> ¡HAMBRE!
          </div>
        )}

        {event && (
          <div className="bubble" key={event.id}>
            <Icon name={event.icon} size={26} />
            <span>{event.message}</span>
          </div>
        )}

        {poops.map((p) => (
          <div key={p.id} className="poop" style={{ left: `${p.x}%` }}>
            <span className="stink" />
            <Icon name="poop" size={34} />
          </div>
        ))}

        <div className="dog-wrap">
          <div className="dog-shadow" />
          <button
            type="button"
            className={`dog-btn mood-${mood.key} ${anim ? `anim-${anim}` : ""}`}
            onClick={handleClick}
            aria-label={`Acariciar a ${name}`}
          >
            <Dog
              coat={coat}
              mood={mood.key}
              frame={frame}
              blink={!sleeping && tick % 11 === 0}
              accessory={accessory}
              dirty={dirty}
            />
          </button>

          {anim === "eat" && <div className="fx fx-eat"><Icon name="meat" size={40} /></div>}
          {anim === "play" && <div className="fx fx-ball"><Icon name="ball" size={34} /></div>}
          {anim === "bath" && (
            <div className="fx fx-bath">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} style={{ "--i": i }}><Icon name="bubbles" size={26} /></span>
              ))}
            </div>
          )}
          {sleeping && <div className="zzz"><span>Z</span><span>z</span><span>z</span></div>}
          {dirty && !sleeping && <div className="flies"><span /><span /></div>}
          {hearts.map((h) => (
            <span key={h.id} className="heart-fx" style={{ left: `${h.x}%` }}>
              <Icon name="heart" size={26} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
