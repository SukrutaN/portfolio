import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sukruta Nadkarni - AI & Space Research Portfolio",
  description: "Computer Science student specializing in AI, Space Research, and innovative technology solutions. PRL Intern at VIT and SEDS-VIT Chairperson.",
  keywords: ["AI", "Space Technology", "Computer Science", "Research", "Portfolio", "Sukruta Nadkarni"],
  authors: [{ name: "Sukruta Nadkarni" }],
  openGraph: {
    title: "Sukruta Nadkarni - AI & Space Research Portfolio",
    description: "Computer Science student specializing in AI, Space Research, and innovative technology solutions.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sukruta Nadkarni - AI & Space Research Portfolio",
    description: "Computer Science student specializing in AI, Space Research, and innovative technology solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased font-sans space-gradient min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
