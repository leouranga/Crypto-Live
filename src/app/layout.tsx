import type { Metadata } from "next";
import "./globals.css";
import BackgroundFX from "./components/BackgroundFX";

export const metadata: Metadata = {
  title: "Crypto Live",
  description: "Live crypto prices",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <BackgroundFX />
        {children}
      </body>
    </html>
  );
}
