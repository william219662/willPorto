import type { Metadata } from "next";
import { Sora } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.intro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sora.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
