import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXARIS — Build smarter. Move faster. Grow further.",
  description: "NEXARIS helps businesses transform ideas into intelligent digital solutions through AI, software engineering, automation and technology consulting.",
  metadataBase: new URL("https://nexaris.co.in"),
  openGraph: {
    title: "NEXARIS — Technology & Digital Solutions",
    description: "Practical solutions. Intelligent technology. Measurable growth.",
    url: "https://nexaris.co.in",
    siteName: "NEXARIS",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
