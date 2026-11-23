import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UP Super TET 2026 | Mock Examination",
  description:
    "A local, browser-only practice examination for the UP Super TET 2026 Primary Assistant Teacher test.",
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
