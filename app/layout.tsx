import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wine Notes | Tu diario de cata",
  description: "Tu biblioteca personal de vinos y notas de cata.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}