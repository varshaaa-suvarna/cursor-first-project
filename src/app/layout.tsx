import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus Dev Studio | Web Development Agency",
  description:
    "We craft fast, beautiful, and scalable websites and web applications that help your business grow. Custom development, UI/UX design, and ongoing support.",
  keywords: [
    "web development",
    "web design",
    "Next.js",
    "React",
    "agency",
    "custom websites",
  ],
  openGraph: {
    title: "Nexus Dev Studio | Web Development Agency",
    description:
      "We craft fast, beautiful, and scalable websites and web applications that help your business grow.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
