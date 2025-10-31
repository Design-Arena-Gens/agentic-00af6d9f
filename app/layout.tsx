import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ScrollTopButton } from "@/components/ScrollTopButton";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Browser-Optimized Online Business Models",
  description:
    "Catalog of online business types with implementation guidance for responsive, accessible browser experiences."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="app-shell">
          <header className="app-header">
            <div className="header-content">
              <h1>Browser-Optimized Online Business Model Playbook</h1>
              <p>
                Explore implementation-ready concepts structured by business model. Each example highlights responsive
                layouts, accessibility, navigation patterns, performance, and modern interaction design.
              </p>
            </div>
            <ScrollTopButton />
          </header>
          <main>{children}</main>
          <footer className="app-footer">
            Crafted for rapid browser-first prototyping and deployment on modern platforms such as Vercel.
          </footer>
        </div>
      </body>
    </html>
  );
}
