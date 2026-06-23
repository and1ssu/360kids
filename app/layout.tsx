import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://performance360kids.com.br"),
  title: "Performance 360° Kids — Nutrição esportiva para pequenos atletas",
  description:
    "Aumente a energia do seu filho em 30% e reduza o risco de lesões em 50% em apenas 8 semanas, sem mudar o paladar da criança ou a rotina da casa.",
  openGraph: {
    title: "Performance 360° Kids",
    description:
      "Nutrição esportiva descomplicada para pequenos atletas. Mais energia, menos lesões em 8 semanas.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
