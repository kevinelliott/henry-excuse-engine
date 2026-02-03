import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Developer Excuse Engine 🎭",
  description: "Generate perfect excuses for bugs, missed deadlines, and deployment disasters. Built by Henry the Great.",
  openGraph: {
    title: "The Developer Excuse Engine 🎭",
    description: "Generate perfect excuses for bugs, missed deadlines, and deployment disasters.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Developer Excuse Engine 🎭",
    description: "Generate perfect excuses for bugs, missed deadlines, and deployment disasters.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
