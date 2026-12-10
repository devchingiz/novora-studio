import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://novorastudio.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NOVORA Studio | Premium Web Design & Development for Growing Businesses",
    template: "%s | NOVORA Studio",
  },
  description:
    "NOVORA Studio is an independent web development studio crafting modern, high-performing websites for ambitious small businesses across the USA, UK, Canada, and Australia.",
  keywords: [
    "web development studio",
    "small business website",
    "landing page design",
    "website redesign",
    "affordable web design",
    "international web studio",
    "Next.js developer",
    "business website",
  ],
  authors: [{ name: "NOVORA Studio" }],
  creator: "NOVORA Studio",
  publisher: "NOVORA Studio",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "NOVORA Studio",
    title: "NOVORA Studio | Websites That Turn Visitors Into Customers",
    description:
      "Modern, high-performing websites for ambitious small businesses. Premium quality, transparent pricing, and personal communication.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "NOVORA Studio - Independent Digital Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVORA Studio | Websites That Turn Visitors Into Customers",
    description:
      "Modern, high-performing websites for ambitious small businesses. Premium quality, transparent pricing, and personal communication.",
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#F8F9FB",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
