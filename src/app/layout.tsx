import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono, Newsreader } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Backdrop, Brackets } from "@/components/Backdrop";
import { SideNav } from "@/components/SideNav";
import { profile } from "@/content/profile";
import "./globals.css";

const hanken = Hanken_Grotesk({ subsets: ["latin", "vietnamese"], variable: "--font-hanken" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });
const serif = Newsreader({ subsets: ["latin", "vietnamese"], axes: ["opsz"], variable: "--font-newsreader" });

const title = `${profile.name}, AI and NLP student`;
const description = `${profile.pitch} Final-year Computer Science student in Ho Chi Minh City, looking for an AI/ML internship.`;

export const metadata: Metadata = {
  title: { default: title, template: `%s, ${profile.name}` },
  description,
  icons: { icon: "/icon.svg" },
  openGraph: { title, description, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

/**
 * Decides before the first paint whether the opening plays: on the portfolio page, once per visit, never with reduced motion.
 * If the page's own script fails to start, the timer uncovers everything.
 */
const opening = `try{var d=document.documentElement;if(location.pathname==="/"&&!location.hash&&!sessionStorage.getItem("intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="first";setTimeout(function(){delete d.dataset.intro},9000)}}catch(e){}`;

/** Applies a hidden side menu before the first paint, so it never flashes open. */
const side = `try{if(localStorage.getItem("side")==="closed")document.documentElement.dataset.side="closed"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: opening + side }} />
      </head>
      <body className={`${hanken.variable} ${mono.variable} ${serif.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" storageKey="notebook-theme" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <div className="frame">
            <SideNav />
            <div className="page min-w-0">{children}</div>
          </div>
          <Backdrop />
          <Brackets />
        </ThemeProvider>
      </body>
    </html>
  );
}
