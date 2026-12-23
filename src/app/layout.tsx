import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "CYNEXIS — Voice Intelligence",
  description:
    "AI-Powered Voice Intelligence System combining speech recognition, intent routing, local language models, and natural voice synthesis.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="bg-white text-[#0F172A] antialiased selection:bg-[#0055FD] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
