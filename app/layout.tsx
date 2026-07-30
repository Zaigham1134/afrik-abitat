import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Agentation } from "agentation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Afrik Abitat - African Real Estate Platform",
  description: "Discover premium properties across Africa. Find homes, villas, and investment opportunities in Senegal, Nigeria, Kenya, and more. Your gateway to African real estate.",
  keywords: ["African real estate", "properties in Africa", "homes for sale", "investment properties", "Senegal real estate", "Nigeria properties"],
  authors: [{ name: "Afrik Abitat Team" }],
  creator: "Afrik Abitat",
  publisher: "Afrik Abitat",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >

      <body className="flex min-h-full w-full max-w-full flex-col overflow-x-clip" suppressHydrationWarning>
        {children}
        <Agentation />
      </body>
    </html>
  );
}
