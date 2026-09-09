import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/shared/Providers";

export const metadata: Metadata = {
  title: {
    default: "EBENEZER — Recrutement",
    template: "%s | EBENEZER",
  },
  description:
    "Soumettez votre candidature pour vous engager dans les équipes de l'événement EBENEZER.",
  keywords: ["EBENEZER", "recrutement", "bénévole", "événement chrétien"],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: "EBENEZER — Recrutement",
    description: "Rejoignez les équipes de l'événement EBENEZER.",
    siteName: "EBENEZER",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#6e1712",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
