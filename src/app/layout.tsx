import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "./client-layout";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mraakil | AI Full Stack Developer & Founder",
  description: "Portfolio of Mraakil, an AI Full Stack Developer and Startup Founder from Sri Lanka. Specialized in Next.js, Python, FastAPI, RAG, and Three.js.",
  keywords: [
    "AI Engineer",
    "Full Stack Developer",
    "Startup Founder",
    "Sri Lanka",
    "University of Moratuwa",
    "Next.js",
    "Three.js",
    "FastAPI",
    "Python",
    "RAG",
    "OpenAI",
    "Google DeepMind"
  ],
  authors: [{ name: "Mraakil", url: "https://github.com/MrAakil" }],
  creator: "Mraakil",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mraakil.dev",
    title: "Mraakil | AI Full Stack Developer & Founder",
    description: "Portfolio of Mraakil, an AI Full Stack Developer and Startup Founder. Specialized in Next.js, Python, FastAPI, RAG, and Three.js.",
    siteName: "Mraakil Portfolio",
    images: [
      {
        url: "https://mraakil.dev/og-image.jpg", // Placeholder or dynamic OG
        width: 1200,
        height: 630,
        alt: "Mraakil Portfolio Overview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mraakil | AI Full Stack Developer & Founder",
    description: "Portfolio of Mraakil, an AI Full Stack Developer and Startup Founder. Specialized in Next.js, Python, FastAPI, RAG, and Three.js.",
    creator: "@mraakil",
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
  // JSON-LD structured data for Person/Organization schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Mraakil",
    "url": "https://mraakil.dev",
    "jobTitle": "AI Full Stack Developer & Startup Founder",
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "University of Moratuwa"
    },
    "knowsAbout": [
      "Artificial Intelligence",
      "AI Engineering",
      "Full Stack Development",
      "Next.js",
      "FastAPI",
      "React",
      "Three.js",
      "Docker",
      "Vector Search",
      "RAG"
    ],
    "sameAs": [
      "https://github.com/MrAakil",
      "https://www.linkedin.com/in/mohammed-aakil/"
    ]
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans overflow-x-hidden selection:bg-primary/30 selection:text-white">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
