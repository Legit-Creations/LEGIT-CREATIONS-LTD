import type { Metadata } from "next";
import FooterPage from "@/components/FooterPage";
import { BRAND, generatePageMetadata, SITE_URL } from "@/config/branding";

export const metadata: Metadata = {
  ...generatePageMetadata(
    "About",
    "Learn about Legit Creations Ltd, a Nigerian technology company working across digital products, commerce and intelligent business systems.",
    ["about Legit Creations", "Legit Creations Ltd Nigeria", "digital product engineering West Africa"],
  ),
  alternates: {
    canonical: new URL("/about", SITE_URL).toString(),
  },
  openGraph: {
    type: "website",
    url: new URL("/about", SITE_URL).toString(),
    title: `About | ${BRAND.name}`,
    description:
      "A technology company working at the intersection of digital products, commerce and intelligent business systems.",
  },
};

export default function AboutPage() {
  return <main className="min-h-screen w-full overflow-x-clip"><FooterPage /></main>;
}
