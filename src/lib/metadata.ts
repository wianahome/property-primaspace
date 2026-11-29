import type { Metadata } from "next";

export const siteConfig = {
  name: "Property PrimaSpace",
  title: "Property PrimaSpace — Jual & Sewa Properti Bali Terpercaya",
  description:
    "Temukan rumah, villa, tanah, dan ruko dijual/disewa di Bali & sekitarnya. Verifikasi legalitas, foto asli, dan bantuan surat menyurat gratis.",
  url: "https://primaspace.id",
  ogImage: "/images/og-default.svg",
};

export const metadataTemplates = {
  home: {
    title: siteConfig.title,
    description: siteConfig.description,
  },
  listing: (params: {
    status?: string;
    tipe?: string;
    lokasi?: string;
    harga?: string;
    count: number;
  }) => ({
    title: `${
      params.status ? capitalize(params.status) : "Properti"
    } ${params.tipe ?? ""} di ${params.lokasi ?? "Bali"} | ${siteConfig.name}`.trim(),
    description: `Cari ${params.status ?? "properti"} ${params.tipe ?? ""} di ${
      params.lokasi ?? "Bali"
    } harga ${params.harga ?? "terjangkau"}. ${params.count} unit tersedia. Hubungi kami via WhatsApp.`,
  }),
  detail: (property: { nama: string; tipe: string; status: string; lokasi: string }) => ({
    title: `${property.nama} | ${property.tipe} ${property.status} ${property.lokasi} | ${siteConfig.name}`,
    description: `${property.tipe} ${property.status} di ${property.lokasi}. Informasi lengkap, legalitas jelas, dan jadwal survei fleksibel.`,
  }),
};

export function buildMetadata(
  payload: { title: string; description: string; canonical?: string },
  overrides?: Partial<Metadata>
): Metadata {
  return {
    title: payload.title,
    description: payload.description,
    alternates: payload.canonical ? { canonical: payload.canonical } : undefined,
    openGraph: {
      title: payload.title,
      description: payload.description,
      url: payload.canonical ?? siteConfig.url,
      siteName: siteConfig.name,
      locale: "id_ID",
      type: "website",
      images: [{ url: siteConfig.ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: payload.title,
      description: payload.description,
      images: [siteConfig.ogImage],
    },
    ...overrides,
  };
}

function capitalize(value: string) {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}
