import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quaylos | Websites With Agency Polish",
  description: "Quaylos creates refined, high-performing websites through direct collaboration, clear pricing, and a faster path to launch.",
  openGraph: { title: "Quaylos | Websites With Agency Polish", description: "Strategy, design, and development for growing businesses—without the agency drag.", type: "website", url: "https://quaylos.com", images: [{ url: "https://quaylos.com/og.png", width: 1200, height: 630, alt: "Quaylos — Websites with agency polish. Without the agency drag." }] },
  twitter: { card: "summary_large_image", title: "Quaylos | Websites With Agency Polish", description: "Strategy, design, and development for growing businesses—without the agency drag.", images: ["https://quaylos.com/og.png"] },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
