import { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import HeroWave from "./components/HeroWave";
import ArticleSection from "./components/ArticleSection";
import AiRecipeModal from "./components/AiRecipeModal";
import { ARTICLES, CATEGORIES, NEW_RECIPES, POPULAR_RECIPES } from "./data/recipes";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiOpen, setAiOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  const filteredNewRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return NEW_RECIPES;
    return NEW_RECIPES.filter(
      (r) =>
        r.title.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleGenerateRecipe = async (e) => {
    e.preventDefault();
    const cleaned = aiPrompt.trim() || "telur, bawang merah, cabai rawit, kecap";
    setAiOpen(true);
    setAiLoading(true);

    try {
      // Nanti ganti ke endpoint Laravel: `${import.meta.env.VITE_API_URL}/api/recipes/generate`
      await new Promise((r) => setTimeout(r, 700));
      setAiResult({
        title: "Tumis Telur Balado Kemangi",
        region: "Sumatera Barat / Rumahan",
        duration: "20 menit",
        servings: "2–3 porsi",
        ingredients: [
          `Bahan dari dapur: ${cleaned}`,
          "3 butir telur ayam, rebus atau dadar",
          "2 sdm minyak goreng & garam secukupnya",
        ],
        steps: [
          "Haluskan kasar bawang merah, bawang putih, dan cabai.",
          "Tumis bumbu hingga harum dan pecah minyak.",
          "Masukkan bahan utama beserta sedikit air, koreksi rasa, lalu sajikan hangat.",
        ],
      });
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-nusa-ink">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenLogin={() => alert("Endpoint auth Laravel akan dihubungkan di tahap 2.")}
      />

      {/* Hero */}
      <section
        id="beranda"
        className="relative flex min-h-[540px] items-center justify-center bg-neutral-900 px-6 py-20 text-center text-white"
      >
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1800&q=80"
          alt="Hidangan Nusantara"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <h1 className="font-serif text-4xl font-bold leading-tight drop-shadow sm:text-6xl">
            Racik Resep Nusantara
            <br />
            dari Bahan di Dapurmu
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/90 sm:text-base">
            Panduan resep khas daerah praktis dan lezat—bisa dicari manual atau
            digenerate otomatis sesuai isi kulkasmu.
          </p>

          <form
            onSubmit={handleGenerateRecipe}
            className="mx-auto mt-7 flex max-w-xl items-center rounded-full bg-white p-1.5 shadow-xl"
          >
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Racik dengan AI: masukkan bahan atau minta ide menu..."
              className="w-full bg-transparent px-4 py-2 text-sm text-nusa-ink placeholder:text-neutral-400 focus:outline-none"
            />
            <button
              type="submit"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-nusa-green text-nusa-gold transition hover:bg-nusa-green-dark cursor-pointer"
              title="Generate dengan AI"
            >
              ✦
            </button>
          </form>
        </div>
      </section>

      <HeroWave />

      {/* Resep Populer */}
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-4">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-3">
          {POPULAR_RECIPES.map((item) => (
            <div
              key={item.id}
              className={`overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm ${
                item.featured ? "md:-mt-8 md:scale-105" : ""
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className={`w-full object-cover ${
                  item.featured ? "h-72" : "h-48"
                }`}
              />
              <div className="p-4 text-center">
                <h3 className="font-serif text-2xl font-bold">{item.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-neutral-600">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Resep Baru */}
      <section id="resep-baru" className="bg-nusa-green py-16 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex items-center justify-center gap-4">
            <span className="hidden h-0.5 w-28 rounded bg-nusa-gold sm:block" />
            <h2 className="font-serif text-4xl font-bold text-nusa-gold">
              Resep Baru
            </h2>
            <span className="hidden h-0.5 w-28 rounded bg-nusa-gold sm:block" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredNewRecipes.map((recipe) => (
              <div
                key={recipe.id}
                className="overflow-hidden rounded-xl bg-white text-nusa-ink shadow-md"
              >
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="h-52 w-full object-cover"
                />
                <div className="p-4 text-center">
                  <h3 className="font-serif text-xl font-bold">{recipe.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-neutral-600">
                    {recipe.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kategori Resep */}
      <section className="bg-nusa-gold py-14">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-8 text-center font-serif text-4xl font-bold text-nusa-green-dark">
            Kategori Resep
          </h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.label;
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() =>
                    setActiveCategory(selected ? null : cat.label)
                  }
                  className={`group relative h-44 overflow-hidden rounded-xl text-center shadow transition cursor-pointer ${
                    selected ? "ring-4 ring-nusa-green-dark" : ""
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/45" />
                  <span className="relative z-10 flex h-full items-center justify-center px-3 font-serif text-2xl font-bold text-white">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tentang Kami */}
      <section id="tentang" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80"
              alt="Tentang RasaNusa"
              className="h-80 w-full rounded-2xl object-cover shadow-md"
            />
          </div>
          <div className="md:col-span-7">
            <h2 className="font-serif text-4xl font-bold text-nusa-ink">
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
            <a
              href="#artikel"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-nusa-gold px-5 py-2.5 text-sm font-semibold text-nusa-green-dark transition hover:brightness-105"
            >
              Selengkapnya →
            </a>
          </div>
        </div>
      </section>

      {/* Artikel (sesuai mockup) */}
      <ArticleSection
        articles={ARTICLES}
        onSelectArticle={(art) => alert(`${art.title}\n\n${art.excerpt}`)}
      />

      {/* Footer */}
      <footer className="bg-nusa-green py-12 text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-4">
          <div className="md:col-span-1">
            <span className="font-serif text-4xl font-bold text-nusa-gold">
              RasaNusa
            </span>
            <p className="mt-3 text-xs leading-relaxed text-white/85">
              Jelajahi resep kuliner Nusantara, racik menu baru dari bahan di
              kulkas dengan AI, baca blog kuliner, dan bagikan resep andalanmu.
            </p>
          </div>

          <div className="text-xs space-y-2">
            <p className="font-semibold text-nusa-gold">Jelajah</p>
            <p><a href="#beranda" className="hover:underline">Beranda</a></p>
            <p><a href="#resep-baru" className="hover:underline">Resep Baru</a></p>
            <p><a href="#tentang" className="hover:underline">Tentang RasaNusa</a></p>
          </div>

          <div className="text-xs space-y-2">
            <p className="font-semibold text-nusa-gold">Fitur dan Komunitas</p>
            <p><a href="#beranda" className="hover:underline">Racik Bahan (AI)</a></p>
            <p><a href="#resep-baru" className="hover:underline">Upload Resep</a></p>
            <p><a href="#artikel" className="hover:underline">Blog Kuliner</a></p>
          </div>

          <div className="text-xs space-y-2">
            <p className="font-semibold text-nusa-gold">Informasi</p>
            <p>Kebijakan Privasi & Ketentuan</p>
            <p className="font-mono text-[11px] text-white/85">
              Email: yusridajeliantisihite@gmail.com
            </p>
          </div>
        </div>
      </footer>

      <AiRecipeModal
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        prompt={aiPrompt}
        result={aiResult}
        loading={aiLoading}
      />
    </div>
  );
}