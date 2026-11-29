import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata, metadataTemplates } from "@/lib/metadata";
import { formatRupiah } from "@/lib/utils";
import {
  getPropertyBySlug,
  properties,
} from "@/data/properties";
import Gallery from "@/components/property/Gallery";
import Specs from "@/components/property/Specs";
import Facilities from "@/components/property/Facilities";
import WhatsAppCTA from "@/components/property/WhatsAppCTA";

type DetailPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }));
}

export function generateMetadata({ params }: DetailPageProps) {
  const property = getPropertyBySlug(params.slug);
  if (!property) return {};
  const payload = metadataTemplates.detail(property);
  return buildMetadata({
    title: payload.title,
    description: payload.description,
    canonical: `/properti/${property.slug}`,
  });
}

export default function DetailPage({ params }: DetailPageProps) {
  const property = getPropertyBySlug(params.slug);

  if (!property) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
            {property.tipe} • {property.area}
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">
            {property.nama}
          </h1>
          <p className="mt-2 text-sm text-slate-600">{property.lokasi}</p>
        </div>
        <div className="rounded-2xl border border-brand-50 bg-white px-5 py-3 text-right shadow-[var(--shadow-soft)]">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Harga {property.status === "sewa" ? "Sewa" : "Jual"}
          </p>
          <p className="text-xl font-semibold text-brand-900">
            {formatRupiah(property.harga)}
          </p>
        </div>
      </div>

      <div className="mt-8">
        <Gallery images={property.images} />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_0.8fr]">
        <div className="space-y-8">
          <section className="rounded-3xl border border-brand-50 bg-white p-6 shadow-[var(--shadow-soft)]">
            <h2 className="text-lg font-semibold text-slate-900">Ringkasan</h2>
            <p className="mt-3 text-sm text-slate-600">{property.ringkasan}</p>
            <p className="mt-4 text-sm text-slate-600">{property.deskripsi}</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900">
              Spesifikasi Utama
            </h2>
            <div className="mt-4">
              <Specs property={property} />
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900">Fasilitas</h2>
            <div className="mt-4">
              <Facilities property={property} />
            </div>
          </section>

          <section className="rounded-3xl border border-brand-50 bg-white p-6 shadow-[var(--shadow-soft)]">
            <h2 className="text-lg font-semibold text-slate-900">Legalitas</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <span className="rounded-full bg-brand-50 px-4 py-2 text-xs font-semibold text-brand-900">
                {property.legalitas}
              </span>
              <span className="rounded-full bg-sand-50 px-4 py-2 text-xs font-semibold text-slate-600">
                {property.sertifikat ?? "Dokumen lengkap tersedia"}
              </span>
            </div>
          </section>

          <section className="rounded-3xl border border-brand-50 bg-white p-6 shadow-[var(--shadow-soft)]">
            <h2 className="text-lg font-semibold text-slate-900">Lokasi</h2>
            <p className="mt-3 text-sm text-slate-600">
              Area {property.area}, {property.lokasi}. Lokasi ditampilkan mendekati
              koordinat aktual untuk menjaga privasi pemilik.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl">
              <iframe
                title={`Peta ${property.nama}`}
                src={`https://maps.google.com/maps?q=${property.koordinat.lat},${property.koordinat.lng}&z=14&output=embed`}
                className="h-64 w-full border-0"
                loading="lazy"
              />
            </div>
            <Link
              href={`https://maps.google.com/?q=${property.koordinat.lat},${property.koordinat.lng}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-900"
            >
              Buka di Google Maps
            </Link>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-brand-50 bg-white p-6 shadow-[var(--shadow-soft)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
              Kode Unit
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {property.kodeUnit}
            </p>
            <div className="mt-6 grid gap-4 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Luas Tanah</span>
                <span className="font-semibold text-slate-900">
                  {property.luasTanah} m²
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Kamar Tidur</span>
                <span className="font-semibold text-slate-900">
                  {property.kamarTidur}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Kamar Mandi</span>
                <span className="font-semibold text-slate-900">
                  {property.kamarMandi}
                </span>
              </div>
            </div>
          </div>

          <WhatsAppCTA property={property} />

          <div className="rounded-3xl border border-brand-50 bg-white p-6 shadow-[var(--shadow-soft)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
              Rekomendasi Serupa
            </p>
            <div className="mt-4 space-y-4">
              {properties
                .filter((item) => item.slug !== property.slug)
                .slice(0, 3)
                .map((item) => (
                  <Link
                    key={item.id}
                    href={`/properti/${item.slug}`}
                    className="flex items-center gap-3 rounded-2xl border border-brand-50 bg-sand-50 p-3"
                  >
                    <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-sand-100">
                      <Image
                        src={item.images[0].src}
                        alt={item.images[0].alt}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.nama}
                      </p>
                      <p className="text-xs text-slate-600">{item.area}</p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
