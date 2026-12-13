import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const bvp = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-bvp",
});
const mono = JetBrains_Mono({ subsets: ["latin", "vietnamese"], variable: "--font-mono-face" });

export const metadata: Metadata = {
  title: "lngphthao — AI/ML Engineer",
  description: "Portfolio of an AI/ML engineer — projects, journey and notes.",
  icons: { icon: "/avatar.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${bvp.variable} ${mono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
