import type { Metadata, Viewport } from "next";
import { Figtree, Gabarito } from "next/font/google";
import "./globals.css";

const gabarito = Gabarito({ variable: "--font-gabarito", subsets: ["latin"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://andamantropico.com"),
  title: "Andaman Tropico | Andaman tour packages from Port Blair",
  description:
    "Andaman holidays planned by a local team in Port Blair. Honeymoon, family, adventure and solo packages, plus hotels, cabs, ferries and water sports.",
  openGraph: { type: "website", siteName: "Andaman Tropico", locale: "en_IN" },
  // Demo only: keeps this copy out of Google. Remove when the site goes live.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${gabarito.variable} ${figtree.variable} antialiased`}
    >
      <body className="font-sans text-[1.0625rem] leading-relaxed">{children}</body>
    </html>
  );
}
