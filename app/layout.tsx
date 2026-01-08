import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jwolan Gurung | Software Developer",
  description: "Professional portfolio of Jwolan Gurung - A passionate software developer specializing in full-stack development with React, Next.js, and modern web technologies.",
  keywords: ["Software Developer", "Full Stack Developer", "React", "Next.js", "TypeScript", "Web Developer", "Jwolan Gurung"],
  authors: [{ name: "Jwolan Gurung" }],
  openGraph: {
    title: "Jwolan Gurung | Software Developer",
    description: "Professional portfolio showcasing projects and skills in modern web development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0f] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
