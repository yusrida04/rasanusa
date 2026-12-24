export default function Navbar({ searchQuery, onSearchChange, onOpenLogin }) {
  return (
    <header className="sticky top-0 z-40 bg-nusa-green/95 backdrop-blur border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
        <a href="#beranda" className="flex items-baseline gap-1.5 text-white">
          <span className="font-serif text-3xl font-bold tracking-tight text-nusa-gold">
            RasaNusa
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/80">
            Kuliner Nusantara
          </span>
        </a>

        <nav className="hidden items-center gap-2 md:flex">
          {[
            ["Beranda", "#beranda"],
            ["Resep", "#resep-baru"],
            ["Tentang", "#tentang"],
            ["Blog", "#artikel"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="rounded-md bg-nusa-gold px-4 py-1.5 text-xs font-semibold text-nusa-green-dark transition hover:brightness-105"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="relative hidden sm:block">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari resep..."
              className="w-48 rounded-full bg-white py-1.5 pl-4 pr-9 text-xs text-nusa-ink placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-nusa-gold"
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-500">
              🔍
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenLogin}
            className="rounded-md bg-nusa-gold px-4 py-1.5 text-xs font-semibold text-nusa-green-dark transition hover:brightness-105 cursor-pointer"
          >
            Login
          </button>
        </div>
      </div>
    </header>
  );
}