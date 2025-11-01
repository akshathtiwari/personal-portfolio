import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Software Engineer - Machine Learning & LLMs | Portfolio",
    template: "%s | Portfolio",
  },
  description:
    "Portfolio of a Software Engineer specializing in Machine Learning and Large Language Models. Explore projects, blog posts, and resume.",
  keywords: [
    "Software Engineer",
    "Machine Learning",
    "LLMs",
    "Large Language Models",
    "ML Engineer",
    "AI Developer",
    "Deep Learning",
    "Natural Language Processing",
  ],
  authors: [{ name: "Software Engineer - Machine Learning & LLMs" }],
  creator: "Software Engineer - Machine Learning & LLMs",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio.example.com",
    siteName: "Software Engineer - Machine Learning & LLMs Portfolio",
    title: "Software Engineer - Machine Learning & LLMs | Portfolio",
    description:
      "Portfolio of a Software Engineer specializing in Machine Learning and Large Language Models.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Engineer - Machine Learning & LLMs | Portfolio",
    description:
      "Portfolio of a Software Engineer specializing in Machine Learning and Large Language Models.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Software Engineer",
              jobTitle: "Software Engineer - Machine Learning & LLMs",
              url: "https://portfolio.example.com",
              sameAs: [
                "https://github.com",
                "https://linkedin.com",
                "https://twitter.com",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
