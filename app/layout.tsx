import type { Metadata } from "next";
import Link from "next/link";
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
  title: "Shipyard — gear for everyday",
  description: "Thoughtful everyday gear for people who build, run, and explore.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="site-header-inner">
            <Link className="brand" href="/" aria-label="Shipyard home">
              <span className="brand-mark" aria-hidden="true">S</span>
              <span>shipyard<span className="brand-period">.</span></span>
            </Link>
            <nav className="site-nav" aria-label="Main navigation">
              <Link href="/#catalog">Shop</Link>
              <Link className="nav-cta" href="/#catalog">Explore gear <span aria-hidden="true">↗</span></Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer" id="footer">
          <div className="site-footer-inner">
            <span className="footer-brand">Shipyard<span className="brand-period">.</span></span>
            <span>Thoughtful gear for all your everyday adventures.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
