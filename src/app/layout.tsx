import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/app/providers";
import { BackgroundFX } from "@/components/BackgroundFX";
import { CursorFX } from "@/components/CursorFX";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Not | Script - Premium FiveM Resources",
  description: "Built For Serious Servers. Exclusive Development, Scripts, and UI/UX for FiveM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full font-[var(--font-cairo)]">
        <AppProviders>
          <BackgroundFX />
          <CursorFX />
          <Navbar />
          <main className="pt-32 pb-20">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
