import type { Property } from "@/types/property";
import { formatNumber } from "@/lib/utils";

type SpecsProps = {
  property: Property;
};

export default function Specs({ property }: SpecsProps) {
  return (
    <div className="grid gap-4 rounded-3xl border border-brand-50 bg-white p-6 shadow-[var(--shadow-soft)] md:grid-cols-2">
      <SpecItem label="Luas Tanah" value={`${formatNumber(property.luasTanah)} m²`} />
      <SpecItem
        label="Luas Bangunan"
        value={property.luasBangunan ? `${formatNumber(property.luasBangunan)} m²` : "-"}
      />
      <SpecItem label="Kamar Tidur" value={`${property.kamarTidur} KT`} />
      <SpecItem label="Kamar Mandi" value={`${property.kamarMandi} KM`} />
      <SpecItem label="Lantai" value={`${property.lantai} Lantai`} />
      <SpecItem label="Legalitas" value={property.legalitas} />
      <SpecItem label="Sertifikat" value={property.sertifikat ?? "-"} />
      <SpecItem label="Tahun Bangun" value={property.tahunBangun?.toString() ?? "-"} />
      <SpecItem label="Orientasi" value={property.orientasi ?? "-"} />
    </div>
  );
}

function SpecItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-sand-50 px-4 py-3 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-900">{value}</span>
    </div>
  );
}
