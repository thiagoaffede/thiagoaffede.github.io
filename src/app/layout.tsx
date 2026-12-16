import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://thiagoaffede.github.io";
const TITLE = "Thiago Affede | Full-stack developer";
const DESCRIPTION =
  "Full-stack developer de Bahía Blanca, Argentina. Sistemas a medida para negocios (ERPs, marketplaces y apps web) con React, Next.js, Laravel y TypeScript. Disponible para freelance.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: "Thiago Affede", url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Thiago Affede",
    locale: "es_AR",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f3f0",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
