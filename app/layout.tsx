import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pixelFont = localFont({
  src: "../public/fonts/PressStart2P-Regular.woff2",
  variable: "--font-pixel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Couleur Jaune | Studio Cr\u00e9atif - Abidjan",
  description:
    "Couleur Jaune - Studio cr\u00e9atif bas\u00e9 \u00e0 Abidjan, C\u00f4te d'Ivoire. Design, D\u00e9veloppement Web & Exp\u00e9riences Num\u00e9riques.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} ${pixelFont.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-pixel-dark">{children}</body>
    </html>
  );
}
