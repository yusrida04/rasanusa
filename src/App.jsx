import { useMemo, useState } from "react";
import { CookingPot, Sparkle } from "phosphor-react";
import Navbar from "./components/Navbar";
import HeroWave from "./components/HeroWave";
import PopularSection from "./components/PopularSection";
import NewRecipesSection from "./components/NewRecipesSection";
import CategorySection from "./components/CategorySection";
import AboutSection from "./components/AboutSection";
import ArticleSection from "./components/ArticleSection";
import AiRecipeModal from "./components/AiRecipeModal";
import {
  ARTICLES,
  CATEGORIES,
  NEW_RECIPES,
  POPULAR_RECIPES,
} from "./data/recipes";

const CONTAINER_X = "mx-auto w-full px-6 md:px-10 lg:px-[73px]";

function normalizeCategory(value) {
  const v = (value || "").trim().toLowerCase();
  if (v === "sambal & bumbu" || v === "sambar & bumbu") return "sambar-bumbu";
  return v;
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiOpen, setAiOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  const filteredNewRecipes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const activeKey = normalizeCategory(activeCategory);

    return NEW_RECIPES.filter((r) => {
      const matchQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.desc.toLowerCase().includes(q);

      const matchCategory =
        !activeKey ||
        !r.category ||
        normalizeCategory(r.category) === activeKey;

      return matchQuery && matchCategory;
    });
  }, [searchQuery, activeCategory]);

  const openRecipePreview = (recipe) => {
    setAiOpen(true);
    setAiLoading(false);
    setAiResult({
      title: recipe.title,
      region: recipe.region || recipe.category || "Nusantara",
      duration: "25 menit",
      servings: "3–4 porsi",
      ingredients: [recipe.desc, "Bumbu dasar & rempah sesuai selera"],
      steps: [
        "Siapkan bahan utama dan bumbu halus.",
        "Masak hingga matang merata dan koreksi rasa.",
      ],
    });
  };

  const handleGenerateRecipe = async (e) => {
    e.preventDefault();
    const cleaned = aiPrompt.trim() || "telur, bawang merah, cabai rawit, kecap";
    setAiOpen(true);
    setAiLoading(true);
    setAiResult(null);

    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      if (apiUrl) {
        const res = await fetch(`${apiUrl}/api/recipes/generate`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ ingredients: cleaned }),
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();
        setAiResult(data.recipe ?? data);
        return;
      }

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
    } catch (err) {
      setAiResult({
        title: "Gagal Meracik Resep",
        region: "Sistem",
        duration: "-",
        servings: "-",
        ingredients: [`Error: ${err.message || "Terjadi kendala koneksi"}`],
        steps: [
          "Pastikan server Laravel aktif dan CORS sudah diizinkan.",
          "Coba ulangi beberapa saat lagi.",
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
        onOpenLogin={() =>
          alert("Endpoint auth Laravel akan dihubungkan di tahap 2.")
        }
      />

      {/* Hero */}
      <section
        id="beranda"
        className="relative flex min-h-[max(640px,55vw)] items-center justify-center overflow-hidden bg-neutral-900 px-6 pb-[max(150px,18vw)] text-center text-white md:px-10 lg:px-[73px]"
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
            <span className="flex h-10 w-10 shrink-0 items-center justify-center text-nusa-green">
              <CookingPot size={20} weight="duotone" />
            </span>
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Racik dengan AI: masukkan bahan atau minta ide menu..."
              className="w-full bg-transparent px-2 py-2 text-sm text-nusa-ink placeholder:text-neutral-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={aiLoading}
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-nusa-green text-nusa-gold transition hover:bg-nusa-green-dark disabled:opacity-60"
              title="Generate dengan AI"
              aria-label="Generate dengan AI"
            >
              <Sparkle size={18} weight="fill" />
            </button>
          </form>
        </div>

        {/* Gelombang harus berada di dalam hero */}
        <HeroWave />
      </section>

      {/* Resep Populer */}
      <PopularSection
        recipes={POPULAR_RECIPES}
        onSelectRecipe={openRecipePreview}
      />

      {/* Resep Baru */}
      <NewRecipesSection
        recipes={filteredNewRecipes}
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        onResetFilters={() => {
          setActiveCategory(null);
          setSearchQuery("");
        }}
        onSelectRecipe={openRecipePreview}
      />

      {/* Kategori Resep */}
      <CategorySection
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {/* Tentang Kami */}
      <AboutSection />

      {/* Artikel */}
      <ArticleSection
        articles={ARTICLES}
        onSelectArticle={(art) => alert(`${art.title}\n\n${art.excerpt}`)}
      />

      {/* Footer */}
      <footer className="bg-nusa-green py-12 text-white">
        <div className={`${CONTAINER_X} grid grid-cols-1 gap-8 md:grid-cols-4`}>
          <div className="md:col-span-1">
            <span className="font-serif text-4xl font-bold text-nusa-gold">
              RasaNusa
            </span>
            <p className="mt-3 text-xs leading-relaxed text-white/85">
              Jelajahi resep kuliner Nusantara, racik menu baru dari bahan di
              kulkas dengan AI, baca blog kuliner, dan bagikan resep andalanmu.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <p className="font-semibold text-nusa-gold">Jelajah</p>
            <p>
              <a href="#beranda" className="hover:underline">
                Beranda
              </a>
            </p>
            <p>
              <a href="#resep-baru" className="hover:underline">
                Resep Baru
              </a>
            </p>
            <p>
              <a href="#tentang" className="hover:underline">
                Tentang RasaNusa
              </a>
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <p className="font-semibold text-nusa-gold">Fitur dan Komunitas</p>
            <p>
              <a href="#beranda" className="hover:underline">
                Racik Bahan (AI)
              </a>
            </p>
            <p>
              <a href="#resep-baru" className="hover:underline">
                Upload Resep
              </a>
            </p>
            <p>
              <a href="#artikel" className="hover:underline">
                Blog Kuliner
              </a>
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <p className="font-semibold text-nusa-gold">Informasi</p>
            <p>Kebijakan Privasi &amp; Ketentuan</p>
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