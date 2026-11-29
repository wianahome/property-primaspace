"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ListingFilters } from "@/data/properties";
import { filterOptions } from "@/data/properties";
import type { Property } from "@/types/property";
import PropertyCard from "@/components/property/PropertyCard";

type FiltersProps = {
  properties: Property[];
  initialFilters: ListingFilters;
};

export default function Filters({ properties, initialFilters }: FiltersProps) {
  const router = useRouter();
  const [filters, setFilters] = useState<ListingFilters>(initialFilters);

  const filtered = useMemo(() => {
    return properties.filter((property) => {
      const statusMatch = filters.status
        ? property.status === filters.status
        : true;
      const tipeMatch = filters.tipe ? property.tipe === filters.tipe : true;
      const lokasiMatch = filters.lokasi
        ? property.lokasi.toLowerCase().includes(filters.lokasi.toLowerCase())
        : true;
      const hargaMatch = filters.harga
        ? matchPriceRange(property.harga, filters.harga)
        : true;

      return statusMatch && tipeMatch && lokasiMatch && hargaMatch;
    });
  }, [filters, properties]);

  const updateFilters = (nextFilters: ListingFilters) => {
    setFilters(nextFilters);
    const params = new URLSearchParams();
    if (nextFilters.status) params.set("status", nextFilters.status);
    if (nextFilters.tipe) params.set("tipe", nextFilters.tipe);
    if (nextFilters.lokasi) params.set("lokasi", nextFilters.lokasi);
    if (nextFilters.harga) params.set("harga", nextFilters.harga);
    const query = params.toString();
    router.replace(`/properti${query ? `?${query}` : ""}`);
  };

  const resetFilters = () => updateFilters({});

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <div className="rounded-3xl border border-brand-50 bg-white p-6 shadow-[var(--shadow-soft)]">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Filter Pencarian</h2>
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-brand-900"
          >
            Reset
          </button>
        </div>

        <div className="mt-6 space-y-4 text-sm text-slate-700">
          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Status
            </span>
            <select
              value={filters.status ?? ""}
              onChange={(event) =>
                updateFilters({
                  ...filters,
                  status: (event.target.value || undefined) as ListingFilters["status"],
                })
              }
              className="w-full rounded-2xl border border-brand-50 bg-sand-50 px-4 py-2"
            >
              <option value="">Semua</option>
              {filterOptions.status.map((item) => (
                <option key={item} value={item}>
                  {item === "jual" ? "Dijual" : "Disewa"}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Tipe Properti
            </span>
            <select
              value={filters.tipe ?? ""}
              onChange={(event) =>
                updateFilters({
                  ...filters,
                  tipe: (event.target.value || undefined) as ListingFilters["tipe"],
                })
              }
              className="w-full rounded-2xl border border-brand-50 bg-sand-50 px-4 py-2"
            >
              <option value="">Semua</option>
              {filterOptions.tipe.map((item) => (
                <option key={item} value={item}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Lokasi / Area
            </span>
            <select
              value={filters.lokasi ?? ""}
              onChange={(event) =>
                updateFilters({
                  ...filters,
                  lokasi: event.target.value || undefined,
                })
              }
              className="w-full rounded-2xl border border-brand-50 bg-sand-50 px-4 py-2"
            >
              <option value="">Semua</option>
              {filterOptions.lokasi.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Rentang Harga
            </span>
            <select
              value={filters.harga ?? ""}
              onChange={(event) =>
                updateFilters({
                  ...filters,
                  harga: event.target.value || undefined,
                })
              }
              className="w-full rounded-2xl border border-brand-50 bg-sand-50 px-4 py-2"
            >
              <option value="">Semua</option>
              {filterOptions.harga.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-brand-50 bg-white px-5 py-4 shadow-[var(--shadow-soft)]">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {filtered.length} Properti ditemukan
            </p>
            <p className="text-xs text-slate-500">
              Filter disesuaikan secara langsung dari data dummy
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-full border border-brand-900/20 px-4 py-2 text-xs font-semibold text-brand-900"
          >
            Hapus Filter
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-brand-50 bg-white p-10 text-center text-sm text-slate-600">
            Belum ada properti yang cocok. Coba ubah filter atau reset.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function matchPriceRange(price: number, rangeValue: string) {
  const range = filterOptions.harga.find((item) => item.value === rangeValue);
  if (!range) return true;
  return price >= range.min && price < range.max;
}
