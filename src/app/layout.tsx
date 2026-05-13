import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const APP_URL = "https://app.ksenda.com";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ksenda.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ksenda — personalized cold email, on autopilot",
    template: "%s — Ksenda",
  },
  description:
    "Find prospects, write each email with AI, send from your inbox, and follow up on Day 3, 7, and 14. Replies thread into the same conversation. Review the ones that matter, automate the rest. No per-seat fee.",
  applicationName: "Ksenda",
  authors: [{ name: "Ksenda" }],
  creator: "Ksenda",
  publisher: "Ksenda",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Ksenda",
    title: "Ksenda — personalized cold email, on autopilot",
    description:
      "Find prospects, AI writes each email, send from your inbox, follow up on Day 3, 7, 14. Replies thread. Review the ones that matter, automate the rest.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Ksenda — personalized cold email, on autopilot",
    description:
      "Find prospects, AI writes each email, send from your inbox, follow up on Day 3, 7, 14. Replies thread. Review the ones that matter, automate the rest.",
  },
  other: {
    "app-url": APP_URL,
  },
};

export const viewport: Viewport = {
  themeColor: "#1f1a26",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-dvh font-sans antialiased">
        {children}
      </body>
      <GoogleAnalytics gaId="G-CGX2SX41XP" />
    </html>
  );
}
