import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Next.js Basics",
  description: "Learning App Router",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
          <h1>My Next.js App</h1>
          <nav style={{ marginBottom: "20px" }}>
            <Link href="/" style={{ marginRight: "12px" }}>Home</Link>
            <Link href="/about">About</Link>
          </nav>
          {children}
        </div>
      </body>
    </html>
  );
}