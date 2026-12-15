import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://midhula-farm-hut.vercel.app"
  ),
  title: "Midhula Farm Hut | Discover the World of Aquatic Life",
  description:
    "Explore ornamental fish, aquatic creatures and the world of Midhula Farm Hut, Thrissur, Kerala.",
  keywords: [
    "Midhula Farm Hut",
    "Fish Farm Thrissur",
    "Ornamental Fish Kerala",
    "Guppies",
    "Platies",
    "Crayfish",
    "Freshwater Shrimp",
    "Aquarium Thrissur",
  ],
  openGraph: {
    title: "Midhula Farm Hut | Discover the World of Aquatic Life",
    description:
      "Explore ornamental fish, aquatic creatures and the world of Midhula Farm Hut, Thrissur, Kerala.",
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Midhula Farm Hut | Discover the World of Aquatic Life",
    description:
      "Explore ornamental fish, aquatic creatures and the world of Midhula Farm Hut, Thrissur, Kerala.",
  },
};

export const viewport: Viewport = {
  themeColor: "#090D10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#090D10] text-[#F3F5F3] antialiased selection:bg-[#D52F91]/35 selection:text-[#F3F5F3]">
        {children}
      </body>
    </html>
  );
}
