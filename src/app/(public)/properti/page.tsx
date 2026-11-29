import { buildMetadata, metadataTemplates } from "@/lib/metadata";
import {
  filterProperties,
  getFiltersFromSearchParams,
  properties,
} from "@/data/properties";
import Filters from "@/components/property/Filters";

type ListingPageProps = {
  searchParams: Record<string, string | string[] | undefined>;
};

export function generateMetadata({ searchParams }: ListingPageProps) {
  const filters = getFiltersFromSearchParams(searchParams);
  const results = filterProperties(properties, filters);
  const payload = metadataTemplates.listing({
    ...filters,
    count: results.length,
  });
  const hasFilters = Object.values(filters).some(Boolean);
  const canonical = "/properti";
  const shouldIndex = !hasFilters || results.length >= 10;

  return buildMetadata(
    { title: payload.title, description: payload.description, canonical },
    {
      robots: shouldIndex
        ? undefined
        : {
            index: false,
            follow: true,
          },
    }
  );
}

export default function ListingPage({ searchParams }: ListingPageProps) {
  const initialFilters = getFiltersFromSearchParams(searchParams);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-12">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">
          Katalog Properti
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">
          Jelajahi listing terbaik sesuai kebutuhanmu
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          Gunakan filter status, tipe, lokasi, dan rentang harga untuk mempersempit
          pilihan. Data masih dummy sebelum integrasi database.
        </p>
      </div>

      <div className="mt-10">
        <Filters properties={properties} initialFilters={initialFilters} />
      </div>
    </div>
  );
}
