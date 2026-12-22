import type { Metadata } from "next";
import { languages, yukiVersion } from "@/data/yuki";
import { Geist_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGames from "@/components/BackgroundGames";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YUKI IDE",
  applicationName: "YUKI IDE",
  appleWebApp: { title: "YUKI IDE" },
  icons: {
    icon: [
      { url: "/yuki-favicon-v1.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/yuki-icon-32-v1.png", sizes: "32x32", type: "image/png" },
      { url: "/yuki-icon-v1.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: [{ url: "/yuki-apple-touch-icon-v1.png", sizes: "180x180", type: "image/png" }],
  },
  description:
    `YUKI v${yukiVersion}: a terminal editor with no external Python packages, ${languages.length} language and file-format modes, 15 themes, Git integration, and optional native acceleration.`,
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
      data-type="software"
      className={`${geistMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <head>
        <meta name="page-type" content="software" />
        <meta name="site-kind" content="software" />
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
        <a href="#main-content" className="skip-link">Skip to content</a>
        <ThemeProvider>
          <BackgroundGames />
          <Navbar />
          <main id="main-content" tabIndex={-1} className="relative z-10 flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
