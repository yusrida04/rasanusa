export default function ArticleSection({ articles = [], onSelectArticle }) {
  if (!articles.length) return null;

  const featured = articles.find((a) => a.featured) || articles[0];
  const sideArticles = articles.filter((a) => a.id !== featured.id).slice(0, 2);

  return (
    <section
      id="artikel"
      className="mx-auto w-full px-6 py-16 md:px-10 lg:px-[73px]"
    >
      <div className="mb-8 flex items-center justify-between">
        <h2 className="font-serif text-4xl font-bold text-nusa-ink md:text-5xl">
          Artikel
        </h2>
        <a
          href="#artikel"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-nusa-gold text-xl font-bold text-nusa-green-dark shadow-md transition hover:scale-105 hover:shadow-lg"
          aria-label="Lihat semua artikel"
        >
          →
        </a>
      </div>

      {/* Grid asimetris: 1 kartu kuning penuh di kiri, 2 kartu di kanan */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <article
          onClick={() => onSelectArticle?.(featured)}
          className="group cursor-pointer overflow-hidden rounded-xl border border-nusa-gold/60 bg-nusa-gold shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl lg:col-span-7"
        >
          <div className="aspect-[16/10] overflow-hidden bg-nusa-green-dark/20">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-6 text-nusa-green-dark">
            <div className="mb-2 flex items-center gap-3 font-mono text-xs uppercase tracking-wider">
              <span>{featured.tag}</span>
              <span>•</span>
              <span>{featured.readTime}</span>
            </div>
            <h3 className="font-serif text-2xl font-bold leading-snug md:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-2 text-sm text-nusa-green-dark/90">
              {featured.excerpt}
            </p>
          </div>
        </article>

        <div className="flex flex-col gap-6 lg:col-span-5">
          {sideArticles.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectArticle?.(item)}
              className="group relative flex min-h-[220px] flex-1 cursor-pointer overflow-hidden rounded-xl bg-neutral-900 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="relative z-10 mt-auto p-5 text-white">
                <span className="font-mono text-[11px] uppercase tracking-wider text-nusa-gold">
                  {item.tag} · {item.readTime}
                </span>
                <h3 className="mt-1 font-serif text-xl font-bold leading-snug">
                  {item.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}