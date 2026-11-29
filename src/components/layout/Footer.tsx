import Link from "next/link";

const footerLinks = [
  { href: "/properti", label: "Katalog Properti" },
  { href: "https://wa.me/6281234567890", label: "Konsultasi WhatsApp" },
];

export default function Footer() {
  const appVersion = process.env.NEXT_PUBLIC_APP_VERSION ?? "1.0.0";

  return (
    <footer className="border-t border-brand-50 bg-sand-100/70">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-900">
            Property PrimaSpace
          </p>
          <p className="text-2xl font-semibold text-slate-900">
            Temukan Properti Impianmu di Bali & Sekitarnya
          </p>
          <p className="text-sm text-slate-700">
            Konsultasi gratis, legalitas jelas, dan pendampingan sampai akad.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="https://wa.me/6281234567890"
              className="rounded-full bg-brand-900 px-5 py-2 text-sm font-semibold text-white"
            >
              WhatsApp Konsultan
            </Link>
            <Link
              href="/properti"
              className="rounded-full border border-brand-900/20 px-5 py-2 text-sm font-semibold text-brand-900"
            >
              Lihat Listing
            </Link>
          </div>
        </div>

        <div className="grid gap-3 text-sm text-slate-700">
          {footerLinks.map((item) =>
            item.href.startsWith("http") ? (
              <a key={item.href} href={item.href} className="hover:text-brand-900">
                {item.label}
              </a>
            ) : (
              <Link key={item.href} href={item.href} className="hover:text-brand-900">
                {item.label}
              </Link>
            )
          )}
          <div className="pt-4 text-xs text-slate-500">
            App Version: {appVersion}
          </div>
        </div>
      </div>
    </footer>
  );
}
