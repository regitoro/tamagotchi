export const SHOP_ITEMS = [
  { id: "cookie", type: "treat", name: "Galleta", cost: 5, icon: "bone", desc: "+15 diversión +5 hambre", effect: { fun: 15, hunger: 5 }, anim: "eat" },
  { id: "toy", type: "treat", name: "Juguete", cost: 10, icon: "ball", desc: "+35 diversión", effect: { fun: 35 }, anim: "play" },
  { id: "shampoo", type: "treat", name: "Champú", cost: 8, icon: "bubbles", desc: "+40 higiene", effect: { hygiene: 40 }, anim: "bath" },
  { id: "vitamin", type: "treat", name: "Vitamina", cost: 8, icon: "star", desc: "+35 energía", effect: { energy: 35 }, anim: "pet" },
  { id: "cap", type: "accessory", name: "Gorra", cost: 15, desc: "Estilo deportivo" },
  { id: "bow", type: "accessory", name: "Moño", cost: 15, desc: "Súper tierno" },
  { id: "glasses", type: "accessory", name: "Lentes", cost: 20, desc: "Muy cool" },
  { id: "crown", type: "accessory", name: "Corona", cost: 40, desc: "Realeza canina" },
];

export const ACHIEVEMENTS = [
  { id: "survivor", name: "Superviviente", desc: "Llegar a las 24:00", test: (s) => !s.ghost },
  { id: "bff", name: "Mejor amigo", desc: "Felicidad final de 80% o más", test: (s) => !s.ghost && s.happiness >= 80 },
  { id: "gamer", name: "Gamer", desc: "15+ puntos en el minijuego", test: (s) => s.minigameBest >= 15 },
  { id: "rich", name: "Ahorrador", desc: "Ganar 40 monedas", test: (s) => s.coinsEarned >= 40 },
  { id: "fashion", name: "Fashionista", desc: "Comprar 2 accesorios", test: (s) => s.owned.length >= 2 },
  { id: "clean", name: "Patrulla limpia", desc: "Limpiar 5 popós", test: (s) => s.poopsCleaned >= 5 },
  { id: "cuddle", name: "Apapachador", desc: "Acariciar 20 veces", test: (s) => s.petCount >= 20 },
  { id: "helper", name: "Atento", desc: "Atender 5 peticiones", test: (s) => s.eventsHandled >= 5 },
];
