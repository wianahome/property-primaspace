import Link from "next/link";
import { metadataTemplates, buildMetadata } from "@/lib/metadata";
import { featuredProperties } from "@/data/properties";
import PropertyCard from "@/components/property/PropertyCard";

export function generateMetadata() {
  return buildMetadata(metadataTemplates.home);
}

export default function HomePage() {
  return (
    <div>
      <section className="mx-auto w-full max-w-6xl px-6 pb-12 pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-700">
              Properti Terverifikasi
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
              Temukan Properti Impianmu di Bali & Sekitarnya
            </h1>
            <p className="text-base text-slate-600">
              Jelajahi rumah, villa, tanah, dan ruko dengan legalitas jelas. Konsultan
              kami siap bantu dari survei hingga akad.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/properti"
                className="rounded-full bg-brand-900 px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-soft)]"
              >
                Cari Properti
              </Link>
              <Link
                href="https://wa.me/6281234567890"
                className="rounded-full border border-brand-900/20 px-6 py-3 text-sm font-semibold text-brand-900"
              >
                Konsultasi WhatsApp
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-brand-50 bg-white p-6 shadow-[var(--shadow-soft)]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">
              Cari Cepat
            </p>
            <form className="mt-4 grid gap-4 text-sm text-slate-700">
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Status
                </span>
                <select className="w-full rounded-2xl border border-brand-50 bg-sand-50 px-4 py-2">
                  <option>Dijual</option>
                  <option>Disewa</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Tipe Properti
                </span>
                <select className="w-full rounded-2xl border border-brand-50 bg-sand-50 px-4 py-2">
                  <option>Villa</option>
                  <option>Rumah</option>
                  <option>Tanah</option>
                  <option>Ruko</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Lokasi
                </span>
                <input
                  className="w-full rounded-2xl border border-brand-50 bg-sand-50 px-4 py-2"
                  placeholder="Badung, Denpasar, Ubud"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Budget
                </span>
                <select className="w-full rounded-2xl border border-brand-50 bg-sand-50 px-4 py-2">
                  <option>{"<"} 1M</option>
                  <option>1M - 2M</option>
                  <option>2M - 5M</option>
                  <option>{">"} 5M</option>
                </select>
              </label>
              <button
                type="button"
                className="rounded-full bg-brand-900 px-4 py-3 text-sm font-semibold text-white"
              >
                Lihat Rekomendasi
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
              Tipe Properti
            </p>
            <h2 className="text-2xl font-semibold text-slate-900">
              Pilihan untuk semua kebutuhan
            </h2>
          </div>
          <Link
            href="/properti"
            className="text-sm font-semibold text-brand-900"
          >
            Lihat semuanya →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Villa", desc: "Premium view pantai & sawah" },
            { title: "Rumah", desc: "Hunian nyaman untuk keluarga" },
            { title: "Tanah", desc: "Lahan investasi masa depan" },
            { title: "Ruko", desc: "Lokasi strategis bisnis" },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-brand-50 bg-white p-5 shadow-[var(--shadow-soft)]"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">
                {item.title}
              </p>
              <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
              Listing Unggulan
            </p>
            <h2 className="text-2xl font-semibold text-slate-900">
              Properti pilihan dengan performa terbaik
            </h2>
          </div>
          <Link
            href="/properti"
            className="text-sm font-semibold text-brand-900"
          >
            Lihat katalog →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProperties.slice(0, 3).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <div className="grid gap-6 rounded-3xl border border-brand-50 bg-brand-900 px-8 py-10 text-white shadow-[var(--shadow-soft)] md:grid-cols-[1.4fr_0.6fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-200">
              CTA WhatsApp
            </p>
            <h2 className="mt-3 text-2xl font-semibold">
              Butuh rekomendasi properti sesuai budget?
            </h2>
            <p className="mt-3 text-sm text-white/80">
              Konsultan kami siap memberikan shortlist terbaik dan jadwal survei.
            </p>
          </div>
          <div className="flex items-center md:justify-end">
            <Link
              href="https://wa.me/6281234567890"
              className="w-full rounded-full bg-white px-6 py-3 text-center text-sm font-semibold text-brand-900 md:w-auto"
            >
              Chat WhatsApp Sekarang
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
