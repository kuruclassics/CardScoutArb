import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CardScout - Sports Card Arbitrage Finder",
  description:
    "Identify profitable grading opportunities for sports cards. Analyze ROI potential between raw and graded cards.",
  keywords: ["sports cards", "arbitrage", "PSA", "BGS", "SGC", "grading", "card flipping"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
