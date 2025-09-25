import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "QuantumBank | Banking Reimagined",
  description:
    "QuantumBank blends cutting-edge technology with human expertise to deliver banking that adapts to every stage of life.",
  openGraph: {
    title: "QuantumBank | Banking Reimagined",
    description:
      "QuantumBank blends cutting-edge technology with human expertise to deliver banking that adapts to every stage of life.",
    url: "https://quantumbank.example.com",
    siteName: "QuantumBank",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "QuantumBank | Banking Reimagined",
    description:
      "QuantumBank blends cutting-edge technology with human expertise to deliver banking that adapts to every stage of life.",
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="bg-dark text-white antialiased">
        {children}
      </body>
    </html>
  );
}
