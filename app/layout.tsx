import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers"; // Add this import

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ayush Ashtikar | ML & Deep Learning Engineer",
  description:
    "Ayush Ashtikar — ML & Deep Learning engineer specializing in Computer Vision, NLP, and full-stack AI system deployment. View projects, experience, and resume.",
  openGraph: {
    title: "Ayush Ashtikar | ML Engineer",
    description:
      "End-to-end ML systems — from raw satellite imagery to deployed inference APIs.",
    url: "https://ayushash1.github.io",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Add suppressHydrationWarning to the html tag
    <html lang="en" suppressHydrationWarning> 
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}