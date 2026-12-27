export default function NewRecipesSection({
  recipes = [],
  activeCategory,
  searchQuery = "",
  onResetFilters,
  onSelectRecipe,
}) {
  const trimmedQuery = searchQuery.trim();
  const hasFilter = Boolean(activeCategory || trimmedQuery);

  return (
    <section id="resep-baru" className="bg-nusa-green py-16 text-white">
      <div className="mx-auto w-full px-6 md:px-10 lg:px-[73px]">
        <div className="mb-8 flex items-center justify-center gap-4">
          <span className="hidden h-0.5 w-28 rounded bg-nusa-gold sm:block" />
          <h2 className="font-serif text-4xl font-bold text-nusa-gold">
            Resep Baru
          </h2>
          <span className="hidden h-0.5 w-28 rounded bg-nusa-gold sm:block" />
        </div>

        {hasFilter && (
          <div className="mb-6 flex flex-wrap items-center justify-center gap-3 text-xs">
            {activeCategory && (
              <span className="rounded-full bg-nusa-gold px-3 py-1 font-semibold text-nusa-green-dark">
                Kategori: {activeCategory}
              </span>
            )}
            {trimmedQuery && (
              <span className="rounded-full bg-white/15 px-3 py-1 text-white">
                Pencarian: &ldquo;{trimmedQuery}&rdquo;
              </span>
            )}
            <button
              type="button"
              onClick={onResetFilters}
              className="cursor-pointer rounded-full border border-white/40 px-3 py-1 text-white transition hover:bg-white/10"
            >
              Reset filter
            </button>
          </div>
        )}

        {recipes.length === 0 ? (
          <p className="py-10 text-center text-sm text-white/85">
            Tidak ada resep yang cocok dengan filter saat ini.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <article
                key={recipe.id}
                onClick={() => onSelectRecipe?.(recipe)}
                className="group cursor-pointer overflow-hidden rounded-xl bg-white text-nusa-ink shadow-md transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div className="overflow-hidden bg-neutral-100">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-serif text-xl font-bold">
                    {recipe.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-neutral-600">
                    {recipe.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}