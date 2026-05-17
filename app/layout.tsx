import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", weight: ["400","500","600","700","800","900"], display: "swap" });

export const metadata: Metadata = {
  title: "PawsFirst Vet & Grooming | Brisbane | Caring for Pets Since 2012",
  description: "Brisbane's most trusted veterinary clinic and pet grooming salon. Expert vets, professional groomers, and a team that genuinely loves your pet. Book online today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
