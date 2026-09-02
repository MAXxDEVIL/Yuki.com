import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YUKI.ide — Zero-Dependency Terminal Text Editor",
  description:
    "A zero-dependency terminal text editor powered by Python stdlib. Syntax highlighting for 17 languages, 15 built-in themes, git integration, AI completions, and more.",
  keywords: ["terminal", "text editor", "python", "TUI", "code editor", "IDE"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var saved = localStorage.getItem('yuki-theme');
                if (saved === 'light') {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.classList.add('light');
                } else if (!saved && window.matchMedia('(prefers-color-scheme: light)').matches) {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.classList.add('light');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-mono">
        <div aria-hidden="true" className="bg-layers">
          <div className="bg-gradient" />
          <div className="bg-grid" />
          <div className="bg-blocks" />
          <div className="bg-scanline" />
        </div>
        <ThemeProvider>
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
