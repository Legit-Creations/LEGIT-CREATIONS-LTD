import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Alata, Arimo, Inter, Lato, Questrial, Ubuntu } from "next/font/google";
import "./globals.css";
import ClientProtector from "@/components/ClientProtector";
import {
  METADATA_TEMPLATES,
  generateOrganizationSchema,
  SITE_LOGO,
  SITE_FAVICON,
  SITE_OG_IMAGE,
  SITE_URL,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_DESCRIPTION_LONG,
  SITE_DESCRIPTION,
} from "@/config/branding";

const alata = Alata({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-alata",
});

const arimo = Arimo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-arimo",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-lato",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const questrial = Questrial({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-questrial",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ubuntu",
  weight: ["300", "400", "500", "700"],
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: METADATA_TEMPLATES.defaultTitle,
    template: METADATA_TEMPLATES.titleTemplate,
  },

  description: SITE_DESCRIPTION,

  keywords: SITE_KEYWORDS,

  alternates: {
    canonical: "./",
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

  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: METADATA_TEMPLATES.defaultTitle,
    description: SITE_DESCRIPTION_LONG,
    images: [
      {
        url: SITE_OG_IMAGE,
        alt: SITE_NAME,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: METADATA_TEMPLATES.defaultTitle,
    description: SITE_DESCRIPTION,
    images: [SITE_OG_IMAGE],
  },

  icons: {
    icon: SITE_FAVICON,
    shortcut: SITE_FAVICON,
    apple: SITE_LOGO,
  },

  manifest: "/manifest.json",

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: SITE_NAME,
  },
};

// Generate canonical JSON-LD schema from branding config
const schema = generateOrganizationSchema();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${ubuntu.variable} ${questrial.variable} ${arimo.variable} ${lato.variable} ${alata.variable} scroll-smooth`}
    >
      <body className="antialiased bg-obsidian text-bone selection:bg-gold/30">
        {/* Client-side protection */}
        <ClientProtector />

        {/* Application */}
        {children}

        {/* Vercel monitoring */}
        <Analytics />
        <SpeedInsights />

        {/* Organization + Person structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      </body>
    </html>
  );
}