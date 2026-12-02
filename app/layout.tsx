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
  title: "NextBites | Discover delicious recipes",
  description: "Explore easy recipes, search by cuisine, and follow step-by-step cooking instructions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
       <body className="min-h-full flex flex-col">
        <nav className="p-4 flex justify-between items-center border-b">
          <h2 className="text-xl font-bold">🍽️ NextBites</h2>
          <p>Discover delicious recipes</p>
        </nav>

        {children}
    
      </body>
    </html>
  );
}
