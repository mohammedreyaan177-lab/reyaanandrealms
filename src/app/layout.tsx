import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Mulish,
  JetBrains_Mono,
  Skranji,
} from "next/font/google";
import { BrushTransitionProvider } from "@/components/animations/BrushTransitionProvider";
import { PortalLoader } from "@/components/experience/PortalLoader";
import { WebGLAudioButton } from "@/components/ui/WebGLAudioButton";
import { GlobalPersonSchema } from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "@/styles/globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const skranji = Skranji({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-nordic",
  display: "swap",
});

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0C1014",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Reyaan (Mohammed Reyaan N) — Automation, Backend & Creative Portfolio",
    template: "%s | Reyaan · Mohammed Reyaan N",
  },
  description:
    "Official portfolio of Reyaan (Mohammed Reyaan / Mohammed Reyaan N) on reyaan.me: Automation Engineer, Backend Developer & Graphic Designer building Express.js APIs, n8n pipelines, AI tools & creative works.",
  authors: [
    { name: "Mohammed Reyaan N", url: SITE_URL },
    { name: "Mohammed Reyaan", url: SITE_URL },
    { name: "Reyaan", url: SITE_URL },
  ],
  creator: "Mohammed Reyaan N",
  publisher: "Mohammed Reyaan N",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${skranji.variable} ${mulish.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#0C1014] text-[#EFEEED] antialiased selection:bg-[#C99D5A]/30 selection:text-[#EFEEED]">
        <GlobalPersonSchema />
        <BrushTransitionProvider>
          <PortalLoader />
          {children}
          <WebGLAudioButton />
        </BrushTransitionProvider>
      </body>
    </html>
  );
}
