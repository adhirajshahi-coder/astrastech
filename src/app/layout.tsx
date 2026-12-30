import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BRAND_INFO } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${BRAND_INFO.name} — Full-Stack Engineering, AI Automation & Growth`,
  description:
    "Freelance portfolio of Adhiraj Shahi (AstrasTech). Building production full-stack software, autonomous AI workflows, and high-converting digital marketing systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
