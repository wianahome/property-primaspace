export type PropertyStatus = "jual" | "sewa";
export type PropertyType = "rumah" | "villa" | "tanah" | "ruko" | "komersial";
export type LegalitasType = "SHM" | "HGB" | "SLF" | "PPJB" | "GIRIK" | "LAINNYA";

export type PropertyImage = {
  src: string;
  alt: string;
};

export type Property = {
  id: string;
  slug: string;
  nama: string;
  kodeUnit: string;
  status: PropertyStatus;
  tipe: PropertyType;
  lokasi: string;
  area: string;
  harga: number;
  luasTanah: number;
  luasBangunan?: number;
  kamarTidur: number;
  kamarMandi: number;
  lantai: number;
  legalitas: LegalitasType;
  sertifikat?: string;
  tahunBangun?: number;
  orientasi?: string;
  ringkasan: string;
  deskripsi: string;
  fasilitasUnit: string[];
  fasilitasBangunan: string[];
  fasilitasLingkungan: string[];
  koordinat: { lat: number; lng: number };
  images: PropertyImage[];
  isFeatured?: boolean;
};
