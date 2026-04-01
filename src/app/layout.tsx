import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI TV Arc Planner",
  description: "Plan multi-season TV series story arcs",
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
