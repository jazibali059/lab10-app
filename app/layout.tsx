import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 10 - Authentication",
  description: "Register, log in and log out with hashed passwords and sessions",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav aria-label="Main menu">
            <ul className="menu">
              <li><Link href="/" className="nav-link">Home</Link></li>
              <li><Link href="/login" className="nav-link">Log in</Link></li>
              <li><Link href="/register" className="nav-link">Register</Link></li>
              <li><Link href="/account" className="nav-link">My account</Link></li>
            </ul>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
