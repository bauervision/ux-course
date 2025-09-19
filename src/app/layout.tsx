import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bauervision UX Course",
  description: "Free UX course for developers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen bg-[var(--bg)] text-[var(--fg)] antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="content" className="mx-auto max-w-6xl px-6 py-10">
          {children}
        </main>
        <footer className="mt-16 border-t">
          <div className="mx-auto max-w-6xl px-6 py-6 text-sm opacity-70">
            © {new Date().getFullYear()} UX Course
          </div>
        </footer>
      </body>
    </html>
  );
}
