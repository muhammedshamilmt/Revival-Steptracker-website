import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "RevivalStep — Walk Every Street in Prayer",
  description:
    "Track personal prayer walks with a private coverage map, follow daily Bible verses, and unite with church and city prayer groups worldwide.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} dark h-full antialiased`}
    >
      <head>
        <meta name="color-scheme" content="dark" />
      </head>
      <body className="min-h-full flex flex-col bg-black px-1 text-foreground font-sans selection:bg-primary/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
