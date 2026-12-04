// Dibuja una matriz de caracteres como SVG pixelado.
// Une píxeles contiguos del mismo color en un solo rectángulo para que sea ligero.
export default function PixelSprite({ rows, palette, size = 64, className = "", title }) {
  const h = rows.length;
  const w = rows[0].length;
  const rects = [];

  rows.forEach((row, y) => {
    let x = 0;
    while (x < w) {
      const ch = row[x];
      if (ch === "." || !palette[ch]) {
        x++;
        continue;
      }
      let len = 1;
      while (x + len < w && row[x + len] === ch) len++;
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={len} height={1} fill={palette[ch]} />);
      x += len;
    }
  });

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={size}
      height={(size * h) / w}
      shapeRendering="crispEdges"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {rects}
    </svg>
  );
}
