import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Woven Light Hero",
  description: "Interactive hero with Three.js and Framer Motion",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{ children: React.ReactNode }>) {
  return (
      <html lang="en">
      <body>{children}</body>
      </html>
  );
}