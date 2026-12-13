import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ramadhan Optima",
  description: "Your month. Your intentions. Your journey.",
  manifest: "/manifest.webmanifest",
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
