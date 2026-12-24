const DEFAULT_CATEGORIES = [
  {
    id: "masakan-utama",
    label: "Masakan Utama",
    lines: ["Masakan", "Utama"],
    image:
      "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "kue-jajanan",
    label: "Kue & Jajanan",
    lines: ["Kue &", "Jajanan"],
    image:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "minuman",
    label: "Minuman",
    lines: ["Minuman"],
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sambar-bumbu",
    label: "Sambar & Bumbu",
    lines: ["Sambar &", "Bumbu"],
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
  },
];

function toDisplayLines(label) {
  const normalized = label.trim().toLowerCase();
  if (normalized === "masakan utama") return ["Masakan", "Utama"];
  if (normalized === "kue & jajanan") return ["Kue &", "Jajanan"];
  if (normalized === "minuman") return ["Minuman"];
  if (normalized === "sambal & bumbu" || normalized === "sambar & bumbu") {
    return ["Sambar &", "Bumbu"];
  }
  return [label];
}

export default function CategorySection({
  categories,
  activeCategory,
  onSelectCategory,
}) {
  const sourceList =
    Array.isArray(categories) && categories.length > 0
      ? categories
      : DEFAULT_CATEGORIES;

  const items = sourceList.slice(0, 4).map((cat, idx) => {
    const fallback = DEFAULT_CATEGORIES[idx] || DEFAULT_CATEGORIES[0];
    const rawLabel =
      typeof cat === "string" ? cat : cat?.label || fallback.label;
    const label =
      rawLabel.trim().toLowerCase() === "sambal & bumbu"
        ? "Sambar & Bumbu"
        : rawLabel;
    const image =
      typeof cat === "string" ? fallback.image : cat?.image || fallback.image;

    return {
      id: cat?.id || fallback.id || label,
      label,
      lines: toDisplayLines(label),
      image,
    };
  });

  return (
    <section id="kategori" className="bg-nusa-gold py-9 md:py-11">
      <div className="mx-auto w-full px-6 md:px-10 lg:px-[73px]">
        <h2 className="mb-6 text-center font-serif text-3xl font-bold leading-none tracking-normal text-nusa-green-dark md:text-[40px]">
          Kategori Resep
        </h2>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-3.5">
          {items.map((cat) => {
            const selected = activeCategory === cat.label;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory?.(selected ? null : cat.label)}
                aria-pressed={selected}
                className={`group relative flex aspect-[16/9] min-h-[140px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-[10px] bg-nusa-green-dark/25 text-center shadow-[0_4px_12px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(0,0,0,0.3)] ${
                  selected ? "ring-3 ring-nusa-green-dark" : ""
                }`}
              >
                {cat.image && (
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                )}

                <div className="pointer-events-none absolute inset-0 z-10 bg-black/45 transition group-hover:bg-black/35" />

                <span
                  style={{
                    color: "#ffffff",
                    fontFamily: "var(--font-serif, Georgia, serif)",
                    textShadow: "0 2px 8px rgba(0,0,0,0.8)",
                  }}
                  className="relative z-20 flex flex-col items-center justify-center px-3 text-2xl font-bold leading-[1.08] tracking-normal md:text-[32px]"
                >
                  {cat.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}