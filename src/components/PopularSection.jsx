import { useEffect, useMemo, useRef } from "react";

const STEP = 3600; // lama satu geseran (milidetik), makin kecil makin cepat

export default function PopularSection({ recipes = [], onSelectRecipe }) {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const animsRef = useRef([]);
  const state = useRef({ inView: true });

  // Minimal 5 kartu supaya putarannya mulus
  const items = useMemo(() => {
    if (!recipes.length) return [];
    const list = [...recipes];
    while (list.length < 5) list.push(...recipes);
    return list;
  }, [recipes]);

  const total = items.length;

  // Jalankan atau jeda semua animasi
  const sync = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const run = !reduce && state.current.inView;
    animsRef.current.forEach((a) => (run ? a.play() : a.pause()));
  };

  useEffect(() => {
    if (!total) return;
    const half = total / 2;
    const stops = [half, 1.85, 1.5, 1.2, 1, 0, -1, -1.2, -1.5, -1.85, -half];

    const frames = stops.map((pos) => {
      const d = Math.abs(pos);
      const x = Math.max(-1.85, Math.min(1.85, pos)) * 94;
      const scale = Math.max(0.58, 1 - Math.min(d, 1.5) * 0.28);
      const opacity = d <= 1.2 ? 1 : Math.max(0, 1 - (d - 1.2) / 0.65);
      return {
        offset: (half - pos) / total,
        transform: `translate3d(${x}%, 0, 0) scale(${scale})`,
        opacity,
        zIndex: Math.round((2 - Math.min(d, 2)) * 20),
      };
    });

    const options = { duration: total * STEP, iterations: Infinity };

    animsRef.current = cardRefs.current.slice(0, total).flatMap((el, i) => {
      const pos = i > half ? i - total : i;
      const start = ((half - pos) / total) * options.duration;

      // transform dan opacity dipisah dari zIndex supaya tetap diproses GPU
      return [
        el.animate(
          frames.map(({ offset, transform, opacity }) => ({ offset, transform, opacity })),
          options
        ),
        el.animate(
          frames.map(({ offset, zIndex }) => ({ offset, zIndex })),
          options
        ),
      ].map((anim) => {
        anim.currentTime = start;
        return anim;
      });
    });
    sync();

    const observer = new IntersectionObserver(([entry]) => {
      state.current.inView = entry.isIntersecting;
      sync();
    });
    observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
      animsRef.current.forEach((a) => a.cancel());
    };
  }, [total]);

  if (!total) return null;

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-white pb-24 pt-[clamp(40px,7vw,140px)]"
    >
      <div
        className="mx-6 grid py-4 md:mx-10 lg:mx-[73px]"
      >
        {items.map((item, i) => (
          <article
            key={`${item.id}-${i}`}
            ref={(node) => {
              cardRefs.current[i] = node;
            }}
            onClick={() => onSelectRecipe?.(item)}
            style={{ gridArea: "1 / 1", willChange: "transform, opacity" }}
            className="w-[78%] cursor-pointer justify-self-center overflow-hidden rounded-[10px] bg-[#fdf9ef] text-center text-black shadow-[0_3px_10px_rgba(0,0,0,0.25)] md:w-[39.3%]"
          >
            <img
              src={item.image}
              alt={item.title}
              className="block aspect-[622/538] w-full rounded-[10px] object-cover"
            />
            <div className="px-5 py-4">
              <h3 className="truncate font-serif text-[clamp(26px,2.8vw,48px)] font-bold leading-tight">
                {item.title}
              </h3>
              <p className="mt-1 line-clamp-2 font-serif text-[clamp(14px,1.35vw,23px)] leading-snug text-neutral-700">
                {item.desc}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}