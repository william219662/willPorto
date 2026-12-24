import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import { profile } from "@/data/portfolio";
import "./globals.css";

const body = Inter({ variable: "--body", subsets: ["latin"] });
const display = Space_Grotesk({ variable: "--display", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.intro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} ${mono.variable}`}
    >
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}