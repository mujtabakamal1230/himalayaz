import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";

import "./globals.css";

const display = localFont({
  src: "../../public/fonts/ppmondwest-reference.woff2",
  variable: "--font-ppmondwest",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-af",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Himalayaz",
  description:
    "Himalayaz is an operating layer for agentic teams, blending strategy and automation in one calm system.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
