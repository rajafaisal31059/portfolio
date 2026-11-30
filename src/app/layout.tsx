import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

// The same faces papercue uses: Fredoka for display, Nunito for text.
const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: profile.name,
  description: profile.description,
};

export const viewport: Viewport = {
  themeColor: "#f3e9d7",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${fredoka.variable} ${nunito.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
