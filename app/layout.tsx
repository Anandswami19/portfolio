import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anand Swami | Backend Developer",
  description:
    "Multi-page website of Anand Swami, backend developer specializing in Node.js, Laravel, scalable APIs, and production systems.",
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="bg-shape bg-shape-a" />
        <div className="bg-shape bg-shape-b" />

        <header className="site-header">
          <div className="wrapper header-inner">
            <Link href="/" className="brand">
              Anand Swami
            </Link>
            <nav className="top-nav" aria-label="Main Navigation">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        {children}

        <footer className="site-footer">
          <div className="wrapper footer-inner">
            <p>Built with focus on backend excellence and clean product experiences.</p>
            <p>© {new Date().getFullYear()} Anand Swami</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
