import PixelSprite from "./PixelSprite";
import { ICONS, PALETTE } from "@/lib/sprites";

export default function Icon({ name, size = 24, className = "" }) {
  const rows = ICONS[name];
  if (!rows) return null;
  return <PixelSprite rows={rows} palette={PALETTE} size={size} className={`icon ${className}`} />;
}
