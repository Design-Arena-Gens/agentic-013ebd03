import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flutter Updates for Developers",
  description: "Curated digest of the latest Flutter releases, roadmap highlights, and tooling improvements for developers.",
  metadataBase: new URL("https://agentic-013ebd03.vercel.app"),
  openGraph: {
    title: "Flutter Updates for Developers",
    description: "See what's new in Flutter, from release highlights to tooling updates.",
    url: "https://agentic-013ebd03.vercel.app",
    siteName: "Flutter Updates",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flutter Updates for Developers",
    description: "See what's new in Flutter for web, mobile, and desktop app developers.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
