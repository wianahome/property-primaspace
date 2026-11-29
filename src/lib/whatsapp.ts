import type { Property } from "@/types/property";

const defaultPhone = "6281234567890";

export function generateWhatsAppUrl(
  property: Property,
  template: "default" | "survey" = "default"
): string {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_CS_NUMBER ?? defaultPhone;
  const unitCode = property.kodeUnit;
  const propertyName = property.nama;

  const templates = {
    default: `Halo PrimaSpace, saya tertarik dengan properti *${propertyName}* (Kode: *${unitCode}*). Bisa bantu informasi lebih lanjut?`,
    survey: `Halo PrimaSpace, saya ingin jadwal survei properti *${propertyName}* (Kode: *${unitCode}*). Kapan waktu yang tersedia?`,
  };

  const text = encodeURIComponent(templates[template]);
  return `https://wa.me/${phone}?text=${text}`;
}
