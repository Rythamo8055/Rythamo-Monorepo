import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rythamo Day — Scientific Habit-Reversal & Mindful Tracker",
  description: "A clinically-backed, low-stimuli habit reversal ledger. Log urges, identify triggers, and practice competing responses to break BFRBs, nail-biting, and repetitive tics.",
  keywords: [
    "habit reversal",
    "habit tracker",
    "tic tracker",
    "bfrb",
    "skin picking",
    "nail biting",
    "mindful tracking",
    "competing response",
    "behavioral therapy",
  ],
  authors: [{ name: "Rythamo" }],
  metadataBase: new URL("https://app.rythamo.qzz.io"),
  openGraph: {
    title: "Rythamo Day — Habit Reversal & Mindful Behavior Tracker",
    description: "A clinically-backed, low-stimuli habit reversal ledger. Log urges, identify triggers, and practice competing responses.",
    url: "https://app.rythamo.qzz.io",
    siteName: "Rythamo Day",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rythamo Day — Habit Reversal",
    description: "Break habit loops with science-backed competing response training.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
