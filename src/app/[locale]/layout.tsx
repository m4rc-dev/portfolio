import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import DocumentLayout from "../../layouts/document-layout";
import { isLocale } from "../../i18n";
import { siteConfig } from "../../lib/seo";
const shareImage = {
  url: "/marcelo-share.png",
  width: 1200,
  height: 630,
  alt: "Marcelo Cagara, full-stack developer in Cebu, Philippines. Pink name sticker with React and Node.js badges.",
};
const title = "Marcelo Cagara | Full-Stack Developer";

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description: siteConfig.description,
  alternates: { canonical: "/" },
  icons: { icon: "/marcelo.png" },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title,
    description: siteConfig.description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image" as const,
    title,
    description: siteConfig.description,
    images: [shareImage],
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DocumentLayout locale={locale}>{children}</DocumentLayout>;
}
