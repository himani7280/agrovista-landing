import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { fonts, site } from "@/data/data";
import "./globals.css";

const fontVariables = {
  [fonts.body.cssVariable]: fonts.body.fontFamily,
  [fonts.heading.cssVariable]: fonts.heading.fontFamily,
} as CSSProperties;

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" style={fontVariables} className="scroll-smooth motion-reduce:scroll-auto">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fonts.googleFontsHref} />
      </head>
      <body className="bg-[#f6f1e4] font-(family-name:--font-body) text-[#12281b] antialiased selection:bg-[#d9601f] selection:text-[#f6f1e4]">
        <ScrollProgress />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
