import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AppHeader } from "@/components/app-header";
import { AppFooter } from "@/components/app-footer";

export const metadata: Metadata = {
  title: "Blogfolio",
  description: "Blog + Notes + Portfolio integrated web service",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground">
        <ThemeProvider>
          {/* Noise overlay */}
          <div className="noise-overlay" />

          {/* Floating orbs background */}
          <div className="floating-orbs fixed inset-0 -z-10">
            <div className="floating-orb" />
            <div className="floating-orb" />
            <div className="floating-orb" />
          </div>

          <AppHeader />
          <main className="mx-auto w-full max-w-[1400px] px-5 py-8 md:py-10">
            {children}
          </main>
          <AppFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
