import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://clevelandwholesale.com"),
  title: {
    default: "Cleveland Wholesale Cash & Carry | Wholesale Distributor in Ohio",
    template: "%s | Cleveland Wholesale Cash & Carry",
  },
  description:
    "Cleveland Wholesale Cash & Carry — Northeast Ohio's trusted wholesale distributor since 1982. Supplying gas stations, convenience stores, smoke shops, restaurants & vending companies with 6,000+ products.",
  keywords: [
    "Cleveland Wholesale",
    "wholesale distributor Cleveland Ohio",
    "convenience store supplier Ohio",
    "gas station wholesale supplier",
    "smoke shop wholesale",
    "candy wholesale Ohio",
    "beverage wholesale",
    "tobacco wholesale Ohio",
    "Northeast Ohio wholesale",
    "cash and carry wholesale",
    "vending company supplier",
    "restaurant wholesale supplier",
  ],
  authors: [{ name: "Cleveland Wholesale Cash & Carry" }],
  creator: "Cleveland Wholesale Cash & Carry",
  publisher: "Cleveland Wholesale Cash & Carry",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://clevelandwholesale.com",
    siteName: "Cleveland Wholesale Cash & Carry",
    title: "Cleveland Wholesale Cash & Carry | Wholesale Distributor in Ohio",
    description:
      "Northeast Ohio's trusted wholesale distributor since 1982. 6,000+ products. Warehouse pickup & local delivery throughout Northeast Ohio.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cleveland Wholesale Cash & Carry",
    description: "Northeast Ohio's trusted wholesale distributor since 1982.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <GoogleAnalytics />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
