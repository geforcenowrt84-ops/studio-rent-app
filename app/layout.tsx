import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Studio Music Booking - Book Your Perfect Studio",
  description: "Professional music studio booking platform with premium facilities and equipment. Find and book the perfect studio for your recording, practice, or podcast needs.",
  keywords: ["music studio", "recording studio", "band practice", "podcast studio", "studio booking"],
  openGraph: {
    title: "Studio Music Booking",
    description: "Book professional music studios with premium facilities",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
