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
  searchParams: Promise<{
    service?: string | string[];
    name?: string | string[];
    email?: string | string[];
    organization?: string | string[];
    inquiry?: string | string[];
    message?: string | string[];
  }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const first = (value?: string | string[]) =>
    Array.isArray(value) ? value[0] : value;
  const serviceSlug = first(params.service);
  const requestedInquiry = first(params.inquiry);
  const service = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;
  const validInquiry = SERVICE_INQUIRY_OPTIONS.some(
    (option) => option.value === requestedInquiry,
  );

  return (
    <GetaQuote
      initialService={service?.slug}
      initialValues={{
        name: first(params.name),
        email: first(params.email),
        organization: first(params.organization),
        inquiry: validInquiry ? requestedInquiry : undefined,
        message: first(params.message),
      }}
      companyName={BRAND.legalName}
      contactEmail={BRAND.email}
      inquiryOptions={SERVICE_INQUIRY_OPTIONS}
    />
  );
}
