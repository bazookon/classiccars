import type { Metadata } from "next";
import { Outfit, Playfair_Display, Source_Serif_4 } from "next/font/google";
import Script from "next/script";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const ui = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ui",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Historias de Autos",
    template: "%s · Historias de Autos",
  },
  description: "Fichas y votación de la exhibición de autos clásicos.",
  openGraph: {
    siteName: "Historias de Autos",
    locale: "es_CL",
    type: "website",
  },
};

export const dynamic = "force-dynamic";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${display.variable} ${serif.variable} ${ui.variable}`}>
        {children}
        <Script
          defer
          src="https://umami.vendeme.app/script.js"
          data-website-id="05f1ed55-8333-40e7-8a32-f57856eb4f26"
        />
      </body>
    </html>
  );
}
