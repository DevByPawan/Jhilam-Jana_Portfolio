import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { profile } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: `${profile.name} | Academic Portfolio`,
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
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} | Academic Portfolio`,
    description: `${profile.role} and PhD Research Scholar in Electronics and Telecommunication Engineering.`,
    type: "website",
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
