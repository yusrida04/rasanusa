export default function AiRecipeModal({ open, onClose, prompt, result, loading }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
          <div>
            <span className="rounded-full bg-nusa-green/10 px-3 py-1 font-mono text-xs font-medium text-nusa-green">
              RasaNusa AI Generator
            </span>
            <h3 className="mt-2 font-serif text-3xl font-bold text-nusa-ink">
              {loading ? "Meracik resep..." : result?.title}
            </h3>
            <p className="text-xs text-neutral-500">Input bahan: {prompt}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-neutral-300 px-3 py-1.5 text-xs font-semibold hover:bg-neutral-100 cursor-pointer"
          >
            Tutup
          </button>
        </div>

        {loading ? (
          <div className="space-y-3 py-8">
            <div className="h-4 w-2/3 animate-pulse rounded bg-neutral-200" />
            <div className="h-4 w-full animate-pulse rounded bg-neutral-200" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-neutral-200" />
          </div>
        ) : (
          result && (
            <div className="mt-5 space-y-5 text-sm text-neutral-700">
              <div className="flex flex-wrap gap-3 font-mono text-xs">
                <span className="rounded bg-nusa-gold/25 px-2.5 py-1 text-nusa-green-dark">
                  Asal: {result.region}
                </span>
                <span className="rounded bg-neutral-100 px-2.5 py-1">
                  Durasi: {result.duration}
                </span>
                <span className="rounded bg-neutral-100 px-2.5 py-1">
                  Porsi: {result.servings}
                </span>
              </div>

              <div>
                <h4 className="font-semibold text-nusa-ink">Bahan Utama</h4>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {result.ingredients.map((ing, idx) => (
                    <li key={idx}>{ing}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-nusa-ink">Langkah Memasak</h4>
                <ol className="mt-2 list-decimal space-y-2 pl-5">
                  {result.steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}