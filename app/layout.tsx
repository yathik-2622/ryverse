/**
 * Root Layout
 * ------------
 * Sets metadata, viewport, and global font imports.
 * Viewport meta is critical for correct rendering on all mobile devices
 * (iPhone, Android, tablet) — without it, mobile browsers render the page
 * at desktop width and scale it down, breaking all responsive breakpoints.
 */
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ryverse — Enterprise AI Engineering",
  description:
    "Ryverse builds production-grade RAG systems, agentic AI pipelines, and enterprise AI architecture. Enterprise AI Systems, Built Right.",
  keywords: [
    "Enterprise AI",
    "RAG systems",
    "Agentic AI",
    "LangGraph",
    "AI consulting",
    "AI architecture",
    "Hyderabad",
  ],
  authors: [
    { name: "Yat Hik", url: "https://linkedin.com/in/yat-hik-1b93a8268" },
  ],
  openGraph: {
    title: "Ryverse — Enterprise AI Engineering",
    description:
      "Production-grade RAG systems, agentic pipelines, and AI architecture for enterprises. Enterprise AI Systems, Built Right.",
    url: "https://ryverse.dev",
    siteName: "Ryverse",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryverse — Enterprise AI Engineering",
    description:
      "Production-grade RAG systems, agentic pipelines, and AI architecture.",
  },
  metadataBase: new URL("https://ryverse.dev"),
};

// Explicit viewport export — critical for mobile rendering.
// Without this, mobile browsers apply their default viewport behavior
// which can override Tailwind's responsive breakpoints.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5, // allow zoom for accessibility — don't lock to 1
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}