export default function AboutSection({
  image = "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
  ctaHref = "#artikel",
}) {
  return (
    <section
      id="tentang"
      className="mx-auto w-full px-6 py-16 md:px-10 lg:px-[73px]"
    >
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-10">
        {/* Foto landscape — mengisi penuh 6 kolom */}
        <div className="md:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-nusa-green/15 bg-nusa-gold/20 shadow-lg">
            <img
              src={image}
              alt="Tentang RasaNusa"
              className="aspect-[16/10] w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Teks kanan — rapat & sejajar dengan foto */}
        <div className="flex flex-col md:col-span-6">
          <h2 className="text-center font-serif text-4xl font-bold tracking-[0.02em] text-nusa-ink md:text-5xl">
            Tentang Kami
          </h2>

          <p className="mt-5 text-base leading-[1.65] tracking-[0.02em] text-neutral-800 md:text-[18px]">
            <strong className="text-nusa-ink">RasaNusa</strong> adalah platform
            kuliner Nusantara yang menggabungkan katalog resep tradisional
            dengan kecerdasan buatan (LLM) untuk membantu pengguna meracik ide
            masakan baru langsung dari bahan yang tersedia di dapur. Selain
            menjelajahi koleksi resep daerah yang tersimpan di basis data lokal,
            pengunjung juga dapat membaca artikel dan tips kuliner di bagian
            blog, serta mengunggah resep baru milik sendiri untuk memperkaya
            arsip rasa bersama komunitas.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
            <a
              href="#beranda"
              className="inline-flex items-center gap-2 rounded-lg border border-nusa-green/30 px-4 py-2.5 text-sm font-semibold tracking-[0.01em] text-nusa-green transition hover:bg-nusa-green/5"
            >
              Coba Racik AI
            </a>
            <a
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-lg bg-nusa-gold px-5 py-2.5 text-sm font-semibold tracking-[0.01em] text-nusa-green-dark shadow-md transition hover:brightness-105 hover:shadow-lg"
            >
              Selengkapnya →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}