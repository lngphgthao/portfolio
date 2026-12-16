import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const hanken = Hanken_Grotesk({ subsets: ["latin", "vietnamese"], variable: "--font-hanken" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "Le Ngoc Phuong Thao, AI/ML engineer",
  description: "Portfolio of Le Ngoc Phuong Thao, a final-year Computer Science student in Ho Chi Minh City looking for an AI/ML internship.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${hanken.variable} ${mono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" storageKey="notebook-theme" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
