import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://infragle.com"),
  title: "Infragle — Web, App & Product Development Agency",
  description: site.description,
  keywords: [
    "Infragle",
    "web development agency",
    "web app development",
    "mobile app development",
    "UI UX design",
    "software agency",
  ],
  openGraph: {
    title: "Infragle — We build software that moves business forward",
    description: site.description,
    type: "website",
    siteName: "Infragle",
    url: "https://infragle.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Infragle — Web, App & Product Development Agency",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#05060b",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable}`}
      suppressHydrationWarning
    >
      <body className="noise antialiased">{children}</body>
    </html>
  );
}
