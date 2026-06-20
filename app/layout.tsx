import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ryverse — Enterprise AI Engineering",
  description: "Production-grade RAG systems, agentic AI pipelines, and enterprise AI architecture.",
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