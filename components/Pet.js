function getMood(pet, happiness) {
  if (pet.isGhost) return { emoji: "👻", text: "Fantasma" };
  if (pet.hunger < 30) return { emoji: "😋", text: "Hambrienta" };
  if (pet.fun < 30) return { emoji: "😴", text: "Aburrida" };
  if (pet.hygiene < 30) return { emoji: "🤢", text: "Sucia" };
  if (happiness < 40) return { emoji: "😢", text: "Triste" };
  return { emoji: "😊", text: "Feliz" };
}

export default function Pet({ name, pet, happiness }) {
  const mood = getMood(pet, happiness);
  return (
    <div className="card pet">
      <div className={`pet-face ${pet.isGhost ? "is-ghost" : ""}`}>{mood.emoji}</div>
      <h2>{name}</h2>
      <p>{mood.text}</p>
    </div>
  );
}