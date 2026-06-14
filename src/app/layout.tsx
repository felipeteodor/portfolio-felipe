import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Felipe | Analista de Redes, Infraestrutura e Cybersegurança",
  description:
    "Portfólio profissional de Luis Felipe Teodoro Marques – especialista em Redes, Infraestrutura e Segurança da Informação. MikroTik, Linux, Windows Server, Firewall, Cloud.",
  keywords: [
    "Analista de Redes",
    "Infraestrutura de TI",
    "Cybersecurity",
    "Segurança da Informação",
    "MikroTik",
    "Linux",
    "Windows Server",
    "Firewall",
    "Cloud Computing",
    "Network Engineer",
    "NOC",
    "SOC",
    "Zabbix",
    "Careaçu MG",
  ],
  authors: [{ name: "Luis Felipe Teodoro Marques" }],
  creator: "Luis Felipe Teodoro Marques",
  openGraph: {
    title: "Felipe | Analista de Redes, Infraestrutura e Cybersegurança",
    description:
      "Portfólio profissional especializado em Redes, Infraestrutura e Segurança da Informação.",
    type: "website",
    locale: "pt_BR",
    url: "https://teodorotech.vercel.app", // ✏️ Update with your domain
  },
  twitter: {
    card: "summary_large_image",
    title: "Felipe | Analista de Redes, Infraestrutura e Cybersegurança",
    description: "Portfólio profissional – Redes, Infraestrutura e Cybersecurity.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-[#050816] text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
