import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const body = Inter({ variable: "--body", subsets: ["latin"] });
const display = Inter_Tight({ variable: "--display", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.intro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
