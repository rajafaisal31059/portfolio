import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";
import { appleTouchIcon, socialImage } from "@/lib/social-image";
import { colors } from "@/lib/tokens";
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

const title = `${profile.name}, software and AI developer`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.links.github }],
  creator: profile.name,
  alternates: { canonical: "/" },
  // GitHub Pages can't send a Referrer-Policy header, so set it here instead.
  referrer: "strict-origin-when-cross-origin",
  icons: {
    apple: {
      url: appleTouchIcon.url,
      sizes: `${appleTouchIcon.size}x${appleTouchIcon.size}`,
      type: appleTouchIcon.type,
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title,
    description: profile.description,
    locale: "en_GB",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.description,
    images: [socialImage],
  },
};

export const viewport: Viewport = {
  themeColor: colors.paper,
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
