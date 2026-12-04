import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";

const pixel = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
});

const read = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-read",
});

export const metadata = {
  title: "Tamagotchi · Pixel Pup",
  description: "Cuida a tu perrito pixel art durante un día completo.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${pixel.variable} ${read.variable}`}>
      <body>{children}</body>
    </html>
  );
}
