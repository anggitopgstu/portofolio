import type { Metadata } from "next";
import { Press_Start_2P, Space_Mono, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import WelcomeLoader from "@/components/WelcomeLoader";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anggito Pangestu | Front-End Developer & AI Creator",
  description:
    "Portofolio Anggito Pangestu — Front-End Developer & AI Content Creator Editing. Building Digital Experiences, One Pixel at a Time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${pressStart.variable} ${spaceMono.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-navy-950 text-slate-100 antialiased selection:bg-neon-cyan selection:text-navy-950">
        <WelcomeLoader /> 
        {children}
      </body>
    </html>
  );
}
