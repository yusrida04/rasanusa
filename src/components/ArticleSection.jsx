import { ArrowRight, CalendarBlank, Eye } from "phosphor-react";

function formatViews(views) {
  if (typeof views === "number") {
    return `${views.toLocaleString("id-ID")} views`;
  }
  return views || "0 views";
}

export default function ArticleSection({ articles = [], onSelectArticle }) {
  if (!articles.length) return null;

  const featured = articles.find((a) => a.featured) || articles[0];
  const sideArticles = articles.filter((a) => a.id !== featured.id).slice(0, 2);

  const featuredDate = featured.updatedAt || featured.date || "15 Agustus 2026";
  const featuredViews = formatViews(featured.views ?? 682);

  return (
    <section
      id="artikel"
      className="mx-auto w-full px-6 py-12 md:px-10 lg:px-[73px]"
    >
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-serif text-4xl font-bold text-nusa-ink md:text-5xl">
          Artikel
        </h2>
        <a
          href="#artikel"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-nusa-gold text-nusa-green-dark shadow-md transition hover:scale-105 hover:shadow-lg"
          aria-label="Lihat semua artikel"
        >
          <ArrowRight size={20} weight="bold" />
        </a>
      </div>

      {/* Grid asimetris: 1 kartu kuning di kiri, 2 kartu samping di kanan */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Kartu Utama Kuning */}
        <article
          onClick={() => onSelectArticle?.(featured)}
          className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-nusa-gold/70 bg-nusa-gold shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl lg:col-span-7"
        >
          <div className="relative aspect-[16/9] overflow-hidden bg-nusa-green-dark/20">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute left-3 top-3 z-10 flex items-center gap-2">
              <span className="rounded-md bg-nusa-green-dark px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-nusa-gold">
                {featured.tag || "Kuliner"}
              </span>
              <span className="rounded-md bg-white/90 px-2 py-1 font-mono text-[10px] font-semibold text-nusa-green-dark">
                Utama
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 text-nusa-green-dark">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-nusa-green-dark/85">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <CalendarBlank size={14} weight="regular" />
                  {featuredDate}
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Eye size={14} weight="regular" />
                  {featuredViews}
                </span>
              </div>

              <h3 className="font-serif text-2xl font-bold leading-snug md:text-[30px]">
                {featured.title}
              </h3>

              {featured.excerpt && (
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-nusa-green-dark/90">
                  {featured.excerpt}
                </p>
              )}
            </div>

            <div className="mt-4 flex items-center border-t border-nusa-green-dark/20 pt-3 font-mono text-xs font-semibold uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5">
                Baca selengkapnya
                <ArrowRight size={14} weight="bold" />
              </span>
            </div>
          </div>
        </article>

        {/* 2 Kartu Samping: selalu tampil judul + tanggal + views, hover munculkan deskripsi dari bawah */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {sideArticles.map((item, idx) => {
            const itemDate =
              item.updatedAt ||
              item.date ||
              (idx === 0 ? "14 Agustus 2026" : "12 Agustus 2026");
            const itemViews = formatViews(
              item.views ?? (idx === 0 ? 428 : 319)
            );
            const itemDesc =
              item.excerpt ||
              item.desc ||
              "Baca panduan praktis dan tips bumbu pilihan di RasaNusa.";

            return (
              <article
                key={item.id}
                onClick={() => onSelectArticle?.(item)}
                className="group relative flex min-h-[245px] flex-1 cursor-pointer flex-col justify-end overflow-hidden rounded-xl bg-neutral-900 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover transition duration-500 group-hover:scale-105 group-hover:brightness-50"
                />

                <div
                  className="pointer-events-none absolute inset-0 z-10"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.48) 55%, rgba(0,0,0,0.14) 100%)",
                  }}
                />

                <div className="relative z-20 p-5 text-white">
                  <div className="mb-1.5 flex items-center gap-3.5 font-mono text-[11px] font-medium text-nusa-gold">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <CalendarBlank size={13} weight="regular" />
                      {itemDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Eye size={13} weight="regular" />
                      {itemViews}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold leading-snug text-white md:text-2xl">
                    {item.title}
                  </h3>

                  <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:mt-2 group-hover:max-h-28 group-hover:opacity-100">
                    <p className="text-xs leading-relaxed text-white/90 sm:text-sm">
                      {itemDesc}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}