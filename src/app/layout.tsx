import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PAT Pindamonhangaba",
    template: "%s | PAT Pindamonhangaba",
  },
  description:
    "Consulte as vagas do Posto de Atendimento ao Trabalhador de Pindamonhangaba.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
