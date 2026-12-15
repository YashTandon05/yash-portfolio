import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { siteMeta } from "@/content/bio";
import CommandPalette from "@/components/CommandPalette";
import { DEFAULT_THEME, themeInitScript } from "@/lib/theme";

// Space Grotesk / Inter are variable; Plex Mono needs explicit weights.
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

// Greek too: Inter is the display face's fallback for "π0.5".
const body = Inter({
  subsets: ["latin", "greek"],
  variable: "--font-inter",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMeta.url),
  title: siteMeta.title,
  description: siteMeta.description,
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    url: siteMeta.url,
    siteName: siteMeta.title,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.title,
    description: siteMeta.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // The inline script restores a saved light theme before the first paint.
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        {children}
        <CommandPalette />
      </body>
    </html>
  );
}
