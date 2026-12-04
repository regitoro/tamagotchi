# 🐶 Tamagotchi · Pixel Pup

Mascota virtual estilo Tamagotchi con estética **pixel art**, hecha con Next.js y React. Tu misión: cuidar a un perrito durante un día completo (24 horas simuladas) sin que se convierta en fantasma.

## Cómo ejecutar el proyecto

Requisitos: [Node.js](https://nodejs.org) 20 o superior.

```bash
# 1. Instalar dependencias (solo la primera vez)
npm install

# 2. Iniciar el servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

Para generar y correr la versión de producción:

```bash
npm run build
npm start
```

## Cómo se juega

1. Escribe el nombre de tu perrito y elige su pelaje (Caramelo, Choco, Nieve, Gris o Chicle).
2. El reloj avanza solo: **6 segundos reales = 1 hora** en el juego. El día termina a las 24:00.
3. Mantén altos sus indicadores: **hambre, diversión, higiene, energía** y **felicidad**.

### Acciones

| Tecla | Botón | Qué hace |
|---|---|---|
| 1 | ALIMENTAR | +25 hambre. Cuidado: darle de comer más de una vez en el mismo periodo cuenta como exceso. |
| 2 | JUGAR | +30 diversión, gasta un poco de energía. |
| 3 | BAÑO | +30 higiene y limpia las popós. |
| 4 | DORMIR / DESPERTAR | Dormido recupera energía, pero no puede hacer nada más. |
| 5 | MINIJUEGO | "Atrapa huesos": 15 s para hacer clic en huesos (+1), huesos dorados (+3) y evitar popós (−2). |
| 6 | TIENDA | Compra premios o accesorios con tus monedas. |
| clic | Perrito | Acariciarlo: salen corazones y sube su felicidad. |

### Reglas importantes

- El día se divide en periodos de 6 horas. En cada uno el perrito **pide comida**.
- Si ignoras **2** peticiones de comida, o lo sobrealimentas **3** veces seguidas, se convierte en **fantasma** 👻 y termina el juego.
- Si la energía llega a 0 se queda dormido solo; si lo despiertas antes de tiempo se pone de malas.
- Cada cierto tiempo hace **peticiones** (jugar, bañarse, caricias, minijuego, dormir). Atenderlas da +3 monedas.
- Aparecen **popós** al azar que ensucian más rápido al perrito.
- De noche (20:00 a 06:00) se cansa más rápido.

### Monedas y tienda

Ganas monedas cuando el perrito está feliz, al atender peticiones y en el minijuego.

- **Premios:** Galleta, Juguete, Champú y Vitamina (suben distintos indicadores).
- **Accesorios:** Gorra, Moño, Lentes y Corona; se ven puestos en el perrito.

### Final del día

Al terminar se muestra un resumen con sus indicadores, tus estadísticas y **8 logros** desbloqueables (Superviviente, Mejor amigo, Gamer, Ahorrador, Fashionista, Patrulla limpia, Apapachador y Atento).

## Estructura del proyecto

```
app/
  page.js          Lógica principal del juego (estado, reloj, acciones, eventos)
  layout.js        Fuentes pixel (Press Start 2P y VT323) y metadatos
  globals.css      Estilos pixel art
components/
  StartScreen.js   Pantalla inicial (nombre y pelaje)
  Pet.js           Pantalla del juego con el perrito y sus animaciones
  Dog.js           Sprite del perrito
  PixelSprite.js   Dibuja matrices de píxeles como SVG
  Icon.js          Íconos pixel art
  StatusBars.js    Barras de indicadores
  ActionButtons.js Botones de acción
  Clock.js         Reloj del día
  MiniGame.js      Minijuego "Atrapa huesos"
  Shop.js          Tienda
  FinalSummary.js  Resumen final y logros
lib/
  sprites.js       Diseños en píxeles del perrito, accesorios e íconos
  shop.js          Artículos de la tienda y logros
  sound.js         Efectos de sonido 8-bit (Web Audio)
```

Todo el arte está hecho con código (matrices de caracteres convertidas a SVG) y los sonidos se generan en el navegador, así que el proyecto no usa imágenes ni audios externos.
