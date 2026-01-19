import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Md Tanweer Anwar | Full Stack Engineer",
  description: "Software engineer with 4+ years of experience building scalable, high-performance mobile and web applications using Flutter, React and TypeScript. Specializing in frontend architecture, performance optimization, and AI integration.",
  keywords: ["Full Stack Engineer", "React", "TypeScript", "Node.js", "Software Engineer", "Web Developer", "Tanweer Anwar"],
  authors: [{ name: "Md Tanweer Anwar" }],
  openGraph: {
    title: "Md Tanweer Anwar | Full Stack Engineer",
    description: "Building scalable, high-performance web applications",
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
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
