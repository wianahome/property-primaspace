import type { Property } from "@/types/property";

type FacilitiesProps = {
  property: Property;
};

export default function Facilities({ property }: FacilitiesProps) {
  const sections = [
    { title: "Fasilitas Unit", items: property.fasilitasUnit },
    { title: "Fasilitas Bangunan", items: property.fasilitasBangunan },
    { title: "Fasilitas Lingkungan", items: property.fasilitasLingkungan },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {sections.map((section) => (
        <div
          key={section.title}
          className="rounded-3xl border border-brand-50 bg-white p-6 shadow-[var(--shadow-soft)]"
        >
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">
            {section.title}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {section.items.length === 0 ? (
              <span className="text-sm text-slate-500">Belum tersedia</span>
            ) : (
              section.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-brand-50 bg-sand-50 px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  {item}
                </span>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
