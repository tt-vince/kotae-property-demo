import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EstateConcierge | Premium Property Rentals",
  description:
    "Beyond simple listings, we curate property experiences. Discover a collection of premium residences designed for your lifestyle, backed by 24/7 concierge support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
        <script id="kotae-embed-js" type="text/javascript" src="https://app.dev.kotae.tokyotechies.co.jp/embed/index.min.js" data-cid="69cf5647c8533d56337a47bf" defer></script>
        <link id="kotae-embed-css" rel="stylesheet" href="https://app.dev.kotae.tokyotechies.co.jp/embed/index.min.css"/>
      </head>
      <body className="bg-surface font-body text-on-surface min-h-screen">
        {children}
      </body>
    </html>
  );
}
