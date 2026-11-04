import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Sable — Brand, Creative & Launch Strategy",
    template: "%s | Sable",
  },
  description:
    "A brand and a launch the next person can carry. Sable helps teams clarify the message, identity, and creative for a campaign or launch.",
  keywords: [
    "brand strategy",
    "creative direction",
    "launch strategy",
    "visual identity",
    "design systems",
    "editorial art direction",
    "narrative assets",
  ],
  authors: [{ name: "Sable (A brand of Nxtfluencez LLC)" }],
  openGraph: {
    title: "Sable — A brand and a launch the next person can carry.",
    description:
      "Creative direction separate from engineering implementation. Event strategy separate from physical event production.",
    type: "website",
    locale: "en_US",
    siteName: "Sable",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sable — Brand, Creative & Launch Strategy",
    description:
      "A brand and a launch the next person can carry. Clarify message, establish identity, design campaign systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#FBF8F1] text-[#161311] antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
