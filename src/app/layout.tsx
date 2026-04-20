import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Desercion Web",
  description: "Sistema de gestion de alertas tempranas de desercion",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
