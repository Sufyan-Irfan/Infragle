import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://infragle.com"),
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  title: {
    default: "Infragle — Digital Product & Development Studio",
    template: "%s | Infragle",
  },
  description: site.description,
  keywords: [
    "Infragle",
    "digital product studio",
    "software development studio",
    "web development",
    "custom web applications",
    "SaaS MVP development",
    "AI automation",
    "mobile app development",
  ],
  openGraph: {
    title: "Infragle — Ideas to impact.",
    description: site.description,
    type: "website",
    siteName: "Infragle",
    url: "https://infragle.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Infragle — Ideas to impact.",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
