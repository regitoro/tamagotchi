"use client";
import { useState } from "react";

export default function StartScreen({ onStart }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!text.trim()) return setError("Escribe un nombre para tu mascota.");
    onStart(text.trim());
  }

  return (
    <main className="center">
      <form className="card start" onSubmit={submit}>
        <h1>TAMAGOTCHI</h1>
        <p>Cuida a tu mascota durante un día completo.</p>
        <label htmlFor="name">¿Cómo se llamará?</label>
        <input
          id="name"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Escribe un nombre"
          maxLength={15}
        />
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">COMENZAR</button>
      </form>
    </main>
  );
}