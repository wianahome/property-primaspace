import Link from "next/link";
import type { Property } from "@/types/property";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

type WhatsAppCTAProps = {
  property: Property;
};

export default function WhatsAppCTA({ property }: WhatsAppCTAProps) {
  const url = generateWhatsAppUrl(property, "default");
  const surveyUrl = generateWhatsAppUrl(property, "survey");

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-brand-50 bg-white p-6 shadow-[var(--shadow-soft)]">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">
          Konsultasi Langsung
        </p>
        <p className="mt-3 text-sm text-slate-600">
          Konsultan kami siap membantu informasi legalitas, harga, hingga jadwal survei.
        </p>
        <div className="mt-5 flex flex-col gap-3">
          <Link
            href={url}
            data-ga-event="whatsapp_click"
            data-property-code={property.kodeUnit}
            className="rounded-full bg-brand-900 px-4 py-3 text-center text-sm font-semibold text-white"
          >
            Chat WhatsApp
          </Link>
          <Link
            href={surveyUrl}
            data-ga-event="whatsapp_click"
            data-property-code={property.kodeUnit}
            className="rounded-full border border-brand-900/20 px-4 py-3 text-center text-sm font-semibold text-brand-900"
          >
            Jadwalkan Survei
          </Link>
        </div>
      </div>

      <div className="fixed bottom-4 left-4 right-4 z-30 rounded-3xl bg-brand-900 p-4 text-white shadow-[var(--shadow-soft)] md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-200">
              CTA Cepat
            </p>
            <p className="text-sm font-semibold">Tanya unit ini sekarang</p>
          </div>
          <Link
            href={url}
            data-ga-event="whatsapp_click"
            data-property-code={property.kodeUnit}
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-900"
          >
            WhatsApp
          </Link>
        </div>
      </div>
    </div>
  );
}
