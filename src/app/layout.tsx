
import type { Metadata } from "next";
// @ts-ignore - Next permite importar CSS global en el layout raíz
import "./globals.css";
import { AuthProvider } from "@/contexts/auth-context";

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
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
