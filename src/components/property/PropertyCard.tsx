import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/types/property";
import { formatRupiah } from "@/lib/utils";

type PropertyCardProps = {
  property: Property;
};

export default function PropertyCard({ property }: PropertyCardProps) {
  const heroImage = property.images[0];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-50 bg-white shadow-[var(--shadow-soft)] transition hover:-translate-y-1">
      <Link href={`/properti/${property.slug}`} className="relative block">
        <div className="aspect-[4/3] w-full overflow-hidden bg-sand-100">
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="absolute left-4 top-4 rounded-full bg-brand-900 px-3 py-1 text-xs font-semibold text-white">
          {property.status === "jual" ? "Dijual" : "Disewa"}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
            {property.tipe} • {property.area}
          </p>
          <h3 className="text-lg font-semibold text-slate-900">
            {property.nama}
          </h3>
          <p className="text-sm text-slate-600">{property.lokasi}</p>
        </div>
        <p className="text-sm text-slate-700">{property.ringkasan}</p>
        <div className="mt-auto flex items-center justify-between">
          <p className="text-base font-semibold text-brand-900">
            {formatRupiah(property.harga)}
            <span className="text-xs font-medium text-slate-500">
              {property.status === "sewa" ? " / tahun" : ""}
            </span>
          </p>
          <Link
            href={`/properti/${property.slug}`}
            className="text-sm font-semibold text-brand-900"
          >
            Detail
          </Link>
        </div>
      </div>
    </article>
  );
}
