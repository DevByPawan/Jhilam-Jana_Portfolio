import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { profile } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: `${profile.name} | Academic Portfolio`,
    template: `%s | ${profile.name}`
  },
  description: `${profile.name}, ${profile.role}, ${profile.affiliation}. Research interests include VLSI architecture, image processing, digital VLSI design, microelectronics, AI, cryptography, and embedded systems.`,
  keywords: [
    profile.name,
    "Academic Portfolio",
    "VLSI",
    "Image Processing",
    "Digital VLSI Design",
    "Microelectronics",
    "Embedded Systems",
    "Jadavpur University",
    "Research Scholar",
    "VLSI Architecture",
    "Image Compression"
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  publisher: profile.name,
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
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${profile.name} | Academic Portfolio`,
    description: `${profile.role} and PhD Research Scholar in Electronics and Telecommunication Engineering.`,
    url: "/",
    siteName: `${profile.name} Academic Portfolio`,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 1200,
        alt: `${profile.name} - ${profile.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | Academic Portfolio`,
    description: `${profile.role} and PhD Research Scholar in Electronics and Telecommunication Engineering.`,
    images: ["/profile.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
