import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

/* Polices auto-hébergées (licence SIL Open Font License) : aucune dépendance externe. */
const serif = localFont({
  src: [
    { path: "../fonts/source-serif-4-latin-opsz-normal.woff2", weight: "200 900", style: "normal" },
    { path: "../fonts/source-serif-4-latin-opsz-italic.woff2", weight: "200 900", style: "italic" },
  ],
  variable: "--font-source-serif",
  display: "swap",
});
const sans = localFont({
  src: [
    { path: "../fonts/public-sans-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../fonts/public-sans-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-public-sans",
  display: "swap",
});

const SITE_URL = process.env.SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ministère de l'Environnement, de la Pêche et du Développement Durable | République du Tchad",
    template: "%s | MEPDD Tchad",
  },
  description:
    "Portail officiel du Ministère de l'Environnement, de la Pêche et du Développement Durable de la République du Tchad : missions, actualités, projets, documentation et services aux citoyens.",
  applicationName: "Portail MEPDD",
  openGraph: { type: "website", locale: "fr_TD", siteName: "Ministère de l'Environnement, de la Pêche et du Développement Durable" },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#174D32", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
