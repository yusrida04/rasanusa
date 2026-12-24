export default function AboutSection({
  image = "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80",
  ctaHref = "#artikel",
}) {
  return (
    <section
      id="tentang"
      className="mx-auto w-full px-6 py-16 md:px-10 lg:px-[73px]"
    >
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-nusa-green/15 bg-nusa-gold/20 shadow-lg">
            <img
              src={image}
              alt="Tentang RasaNusa"
              className="h-80 w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>
        </div>

        <div className="md:col-span-7">
          <span className="font-mono text-xs uppercase tracking-widest text-nusa-green">
            Arsip &amp; AI Dapur Nusantara
          </span>
          <h2 className="mt-1 font-serif text-4xl font-bold text-nusa-ink md:text-5xl">
            Tentang Kami
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
            <strong className="text-nusa-ink">RasaNusa</strong> adalah platform
            kuliner Nusantara yang menggabungkan katalog resep tradisional
            dengan kecerdasan buatan (LLM) untuk membantu pengguna meracik ide
            masakan baru langsung dari bahan yang tersedia di dapur. Selain
            menjelajahi koleksi resep daerah, pengunjung juga dapat membaca
            artikel kuliner serta mengunggah resep sendiri.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-lg bg-nusa-gold px-5 py-2.5 text-sm font-semibold text-nusa-green-dark shadow-md transition hover:brightness-105 hover:shadow-lg"
            >
              Selengkapnya →
            </a>
            <a
              href="#beranda"
              className="inline-flex items-center gap-2 rounded-lg border border-nusa-green/30 px-4 py-2.5 text-sm font-semibold text-nusa-green transition hover:bg-nusa-green/5"
            >
              Coba Racik AI
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}