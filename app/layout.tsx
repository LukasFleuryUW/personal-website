import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Aurora from "@/components/Aurora";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { SITE_URL, pageMetadata } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "Lukas Fleury | Mechanical Engineering",
    description:
      "Mechanical Engineering student at the University of Waterloo. I design, build, and automate — robotic arms, drones, and whatever's on the bench next.",
    path: "/",
  }),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${display.variable} ${mono.variable}`}
    >
      <body className="grain font-sans">
        <Aurora />
        <div className="stack">
          <Nav />
          <main className="mx-auto max-w-6xl px-6 pt-8 pb-24 md:pt-16">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
