import type { Metadata } from "next";
import GetaQuote from "@/components/GetaQuote";
import { BRAND, generatePageMetadata, SITE_URL } from "@/config/branding";
import { SERVICE_INQUIRY_OPTIONS, getServiceBySlug } from "@/data/services";
export const metadata: Metadata = {
  ...generatePageMetadata(
    "Contact",
    `Contact ${BRAND.legalName} for custom software development, digital infrastructure, e-commerce solutions, business partnerships, and project enquiries.`,
    [
      "contact Legit Creations",
      "software development enquiries Nigeria",
      "business technology partnerships",
    ],
  ),
  alternates: {
    canonical: new URL("/contact", SITE_URL).toString(),
  },
  openGraph: {
    type: "website",
    url: new URL("/contact", SITE_URL).toString(),
    title: `Contact | ${BRAND.name}`,
    description:
      `Get in touch with ${BRAND.legalName} about software, digital infrastructure, e-commerce, and business technology projects.`,
  },
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string | string[] }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service: serviceParam } = await searchParams;
  const serviceSlug = Array.isArray(serviceParam) ? serviceParam[0] : serviceParam;
  const service = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;

  return (\n    <GetaQuote\n      initialService={service?.slug}\n      companyName={BRAND.legalName}\n      contactEmail={BRAND.email}\n      inquiryOptions={SERVICE_INQUIRY_OPTIONS}\n    />\n  );
}
