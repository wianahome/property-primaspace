import type { Property, PropertyStatus, PropertyType } from "@/types/property";

export const properties: Property[] = [
  {
    id: "prop-1",
    slug: "villa-senja-ungasan-ps-bdg-001",
    nama: "Villa Senja Ungasan",
    kodeUnit: "PS-BDG-001",
    status: "jual",
    tipe: "villa",
    lokasi: "Badung, Bali",
    area: "Ungasan",
    harga: 4200000000,
    luasTanah: 210,
    luasBangunan: 170,
    kamarTidur: 3,
    kamarMandi: 3,
    lantai: 2,
    legalitas: "SHM",
    sertifikat: "SHM No. 443/UGS",
    tahunBangun: 2021,
    orientasi: "Selatan",
    ringkasan: "Villa modern dengan view sunset, 10 menit ke Pantai Melasti.",
    deskripsi:
      "Villa Senja Ungasan menawarkan ruang keluarga terbuka, taman tropis, dan akses cepat ke pusat kuliner Jimbaran. Cocok untuk hunian maupun investasi sewa harian.",
    fasilitasUnit: ["AC", "Dapur", "Balkon", "Kamar Mandi Dalam"],
    fasilitasBangunan: ["Kolam Renang", "Parkir", "Security 24 Jam"],
    fasilitasLingkungan: ["Dekat Pantai", "Akses Jalan Raya", "Mall"],
    koordinat: { lat: -8.8125, lng: 115.1697 },
    images: [
      { src: "/images/properties/villa-1.svg", alt: "Tampak depan Villa Senja" },
      { src: "/images/properties/villa-2.svg", alt: "Area kolam renang" },
      { src: "/images/properties/house-1.svg", alt: "Ruang keluarga" },
      { src: "/images/properties/house-2.svg", alt: "Kamar utama" },
    ],
    isFeatured: true,
  },
  {
    id: "prop-2",
    slug: "rumah-keluarga-sanur-ps-dps-014",
    nama: "Rumah Keluarga Sanur",
    kodeUnit: "PS-DPS-014",
    status: "jual",
    tipe: "rumah",
    lokasi: "Denpasar, Bali",
    area: "Sanur",
    harga: 1850000000,
    luasTanah: 140,
    luasBangunan: 120,
    kamarTidur: 3,
    kamarMandi: 2,
    lantai: 1,
    legalitas: "HGB",
    sertifikat: "HGB No. 891/SNR",
    tahunBangun: 2018,
    orientasi: "Timur",
    ringkasan: "Rumah nyaman dekat sekolah internasional dan pusat kuliner Sanur.",
    deskripsi:
      "Rumah satu lantai dengan pencahayaan alami maksimal, akses ke beach walk, dan lingkungan aman. Cocok untuk keluarga muda.",
    fasilitasUnit: ["Dapur", "Taman", "Carport"],
    fasilitasBangunan: ["CCTV", "Parkir"],
    fasilitasLingkungan: ["Sekolah", "Rumah Sakit", "Dekat Pantai"],
    koordinat: { lat: -8.7075, lng: 115.2625 },
    images: [
      { src: "/images/properties/house-1.svg", alt: "Tampak depan Rumah Sanur" },
      { src: "/images/properties/house-2.svg", alt: "Ruang makan" },
      { src: "/images/properties/villa-2.svg", alt: "Ruang keluarga" },
      { src: "/images/properties/land-1.svg", alt: "Taman belakang" },
    ],
    isFeatured: true,
  },
  {
    id: "prop-3",
    slug: "tanah-investasi-tabanan-ps-tbn-022",
    nama: "Tanah Investasi Tabanan",
    kodeUnit: "PS-TBN-022",
    status: "jual",
    tipe: "tanah",
    lokasi: "Tabanan, Bali",
    area: "Kediri",
    harga: 975000000,
    luasTanah: 320,
    kamarTidur: 0,
    kamarMandi: 0,
    lantai: 0,
    legalitas: "SHM",
    ringkasan: "Lahan siap bangun dengan akses 6 meter, 15 menit ke Canggu.",
    deskripsi:
      "Lokasi berkembang dengan potensi ROI tinggi. Cocok untuk villa cluster atau rumah tinggal.",
    fasilitasUnit: [],
    fasilitasBangunan: [],
    fasilitasLingkungan: ["Akses Jalan Raya", "Dekat Pantai"],
    koordinat: { lat: -8.6262, lng: 115.1569 },
    images: [
      { src: "/images/properties/land-1.svg", alt: "Kontur lahan Tabanan" },
      { src: "/images/properties/house-2.svg", alt: "Akses jalan menuju lahan" },
      { src: "/images/properties/villa-1.svg", alt: "Pemandangan sekitar" },
    ],
  },
  {
    id: "prop-4",
    slug: "ruko-strategis-kuta-ps-kt-009",
    nama: "Ruko Strategis Kuta",
    kodeUnit: "PS-KT-009",
    status: "sewa",
    tipe: "ruko",
    lokasi: "Badung, Bali",
    area: "Kuta",
    harga: 180000000,
    luasTanah: 90,
    luasBangunan: 160,
    kamarTidur: 0,
    kamarMandi: 2,
    lantai: 2,
    legalitas: "HGB",
    ringkasan: "Ruko 2 lantai di pusat wisata, dekat area komersial utama.",
    deskripsi:
      "Trafik tinggi sepanjang hari, cocok untuk cafe, studio, atau kantor travel. Parkir luas dan signage premium.",
    fasilitasUnit: ["Balkon"],
    fasilitasBangunan: ["Parkir", "Security 24 Jam"],
    fasilitasLingkungan: ["Akses Jalan Raya", "Mall"],
    koordinat: { lat: -8.7182, lng: 115.1687 },
    images: [
      { src: "/images/properties/ruko-1.svg", alt: "Ruko tampak depan" },
      { src: "/images/properties/commerce-1.svg", alt: "Area lantai dasar" },
      { src: "/images/properties/house-1.svg", alt: "Lantai dua ruko" },
    ],
    isFeatured: true,
  },
  {
    id: "prop-5",
    slug: "villa-pantai-cemagi-ps-bdg-033",
    nama: "Villa Pantai Cemagi",
    kodeUnit: "PS-BDG-033",
    status: "sewa",
    tipe: "villa",
    lokasi: "Badung, Bali",
    area: "Cemagi",
    harga: 320000000,
    luasTanah: 260,
    luasBangunan: 190,
    kamarTidur: 4,
    kamarMandi: 4,
    lantai: 2,
    legalitas: "PPJB",
    ringkasan: "Villa tepi pantai dengan akses private beach dan rooftop lounge.",
    deskripsi:
      "Sewa jangka panjang dengan fasilitas lengkap, cocok untuk ekspatriat dan digital nomad.",
    fasilitasUnit: ["AC", "Dapur", "Balkon"],
    fasilitasBangunan: ["Kolam Renang", "Gym", "Security 24 Jam"],
    fasilitasLingkungan: ["Dekat Pantai", "Cafe"],
    koordinat: { lat: -8.6389, lng: 115.1022 },
    images: [
      { src: "/images/properties/villa-2.svg", alt: "Villa Cemagi tampak laut" },
      { src: "/images/properties/house-2.svg", alt: "Rooftop lounge" },
      { src: "/images/properties/villa-1.svg", alt: "Ruang tamu" },
    ],
  },
  {
    id: "prop-6",
    slug: "rumah-minimalis-gianyar-ps-gny-008",
    nama: "Rumah Minimalis Gianyar",
    kodeUnit: "PS-GNY-008",
    status: "jual",
    tipe: "rumah",
    lokasi: "Gianyar, Bali",
    area: "Ubud",
    harga: 1350000000,
    luasTanah: 130,
    luasBangunan: 110,
    kamarTidur: 2,
    kamarMandi: 2,
    lantai: 1,
    legalitas: "SHM",
    ringkasan: "Rumah minimalis dengan view sawah, 8 menit ke pusat Ubud.",
    deskripsi:
      "Lingkungan tenang dengan akses mudah ke pusat seni dan wellness Ubud. Cocok untuk hunian jangka panjang.",
    fasilitasUnit: ["Dapur", "Taman"],
    fasilitasBangunan: ["Parkir"],
    fasilitasLingkungan: ["Akses Jalan Raya", "Sekolah"],
    koordinat: { lat: -8.5069, lng: 115.2625 },
    images: [
      { src: "/images/properties/house-1.svg", alt: "Rumah Gianyar tampak depan" },
      { src: "/images/properties/house-2.svg", alt: "Ruang keluarga" },
      { src: "/images/properties/land-1.svg", alt: "Teras belakang" },
    ],
  },
  {
    id: "prop-7",
    slug: "komersial-seminyak-ps-bdg-041",
    nama: "Komersial Seminyak",
    kodeUnit: "PS-BDG-041",
    status: "sewa",
    tipe: "komersial",
    lokasi: "Badung, Bali",
    area: "Seminyak",
    harga: 265000000,
    luasTanah: 180,
    luasBangunan: 200,
    kamarTidur: 0,
    kamarMandi: 2,
    lantai: 2,
    legalitas: "HGB",
    ringkasan: "Bangunan komersial siap pakai di kawasan lifestyle Seminyak.",
    deskripsi:
      "Layout fleksibel untuk boutique, salon, atau kantor kreatif. Akses parkir dan frontage lebar.",
    fasilitasUnit: ["Balkon"],
    fasilitasBangunan: ["Parkir", "Security 24 Jam"],
    fasilitasLingkungan: ["Mall", "Cafe"],
    koordinat: { lat: -8.6916, lng: 115.1681 },
    images: [
      { src: "/images/properties/commerce-1.svg", alt: "Bangunan komersial Seminyak" },
      { src: "/images/properties/ruko-1.svg", alt: "Area depan bangunan" },
      { src: "/images/properties/house-2.svg", alt: "Interior lantai satu" },
    ],
  },
  {
    id: "prop-8",
    slug: "tanah-cliff-uluwatu-ps-bdg-052",
    nama: "Tanah Cliff Uluwatu",
    kodeUnit: "PS-BDG-052",
    status: "jual",
    tipe: "tanah",
    lokasi: "Badung, Bali",
    area: "Uluwatu",
    harga: 5600000000,
    luasTanah: 520,
    kamarTidur: 0,
    kamarMandi: 0,
    lantai: 0,
    legalitas: "SHM",
    ringkasan: "Lahan premium tebing dengan view samudra lepas.",
    deskripsi:
      "Lokasi eksklusif untuk villa private atau boutique resort. Potensi sewa harian tinggi.",
    fasilitasUnit: [],
    fasilitasBangunan: [],
    fasilitasLingkungan: ["Dekat Pantai", "Akses Jalan Raya"],
    koordinat: { lat: -8.8291, lng: 115.0843 },
    images: [
      { src: "/images/properties/land-1.svg", alt: "Kontur lahan Uluwatu" },
      { src: "/images/properties/villa-1.svg", alt: "Akses jalan menuju lahan" },
      { src: "/images/properties/villa-2.svg", alt: "View laut" },
    ],
    isFeatured: true,
  },
];

export const featuredProperties = properties.filter((item) => item.isFeatured);

export const filterOptions = {
  status: ["jual", "sewa"] satisfies PropertyStatus[],
  tipe: ["rumah", "villa", "tanah", "ruko", "komersial"] satisfies PropertyType[],
  lokasi: [
    "Bali",
    "Badung, Bali",
    "Denpasar, Bali",
    "Gianyar, Bali",
    "Tabanan, Bali",
  ],
  harga: [
    { label: "< 1M", min: 0, max: 1000000000, value: "0-1m" },
    { label: "1M - 2M", min: 1000000000, max: 2000000000, value: "1m-2m" },
    { label: "2M - 5M", min: 2000000000, max: 5000000000, value: "2m-5m" },
    { label: "> 5M", min: 5000000000, max: Infinity, value: "5m+" },
  ],
};

export type ListingFilters = {
  status?: PropertyStatus;
  tipe?: PropertyType;
  lokasi?: string;
  harga?: string;
};

export function getPropertyBySlug(slug: string) {
  return properties.find((item) => item.slug === slug);
}

export function filterProperties(data: Property[], filters: ListingFilters) {
  return data.filter((property) => {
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
}

export function getFiltersFromSearchParams(
  searchParams: Record<string, string | string[] | undefined>
): ListingFilters {
  const status = pickFirst(searchParams.status);
  const tipe = pickFirst(searchParams.tipe);
  const lokasi = pickFirst(searchParams.lokasi);
  const harga = pickFirst(searchParams.harga);

  return {
    status: isStatus(status) ? status : undefined,
    tipe: isType(tipe) ? tipe : undefined,
    lokasi: lokasi || undefined,
    harga: harga || undefined,
  };
}

function pickFirst(value?: string | string[]) {
  if (!value) return undefined;
  return Array.isArray(value) ? value[0] : value;
}

function isStatus(value?: string): value is PropertyStatus {
  if (!value) return false;
  return filterOptions.status.includes(value as PropertyStatus);
}

function isType(value?: string): value is PropertyType {
  if (!value) return false;
  return filterOptions.tipe.includes(value as PropertyType);
}

function matchPriceRange(price: number, rangeValue: string) {
  const range = filterOptions.harga.find((item) => item.value === rangeValue);
  if (!range) return true;
  return price >= range.min && price < range.max;
}
