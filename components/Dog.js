import PixelSprite from "./PixelSprite";
import { buildDog, dogPalette } from "@/lib/sprites";

export default function Dog({ coat = "caramelo", size = 192, className = "", ...look }) {
  return (
    <PixelSprite
      rows={buildDog(look)}
      palette={dogPalette(coat, look.ghost)}
      size={size}
      className={className}
      title="Perrito"
    />
  );
}
