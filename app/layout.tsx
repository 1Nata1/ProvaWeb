import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Computadores | Painel de gerenciamento",
  description: "Gerencie computadores conectados ao MockAPI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
