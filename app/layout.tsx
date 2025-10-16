import type { Metadata } from "next";
import { Inter, Caveat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Scholarly - Your Cozy Study Companion",
  description: "AI-powered study planning in a warm, café-inspired environment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${inter.variable} ${caveat.variable} antialiased transition-colors duration-300`}
        style={{ 
          backgroundColor: '#FFF8E7', 
          color: '#4A3F35',
          fontFamily: 'var(--font-inter), system-ui, -apple-system, sans-serif'
        }}
      >
        {children}
      </body>
    </html>
  );
}
