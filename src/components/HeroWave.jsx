export default function HeroWave() {
  return (
    <div className="relative -mt-1 w-full overflow-hidden bg-white">
      <svg
        viewBox="0 0 1440 160"
        className="block h-24 w-full md:h-36"
        preserveAspectRatio="none"
      >
        <defs>
          <path
            id="populerWave"
            d="M0,70 C180,155 360,15 540,75 C720,135 900,10 1080,75 C1260,135 1360,65 1440,80"
          />
        </defs>
        <path
          d="M0,0 L1440,0 L1440,78 C1320,130 1160,10 960,76 C760,142 580,15 380,82 C210,138 90,52 0,80 Z"
          fill="#1b4d20"
        />
        <text
          fill="#111312"
          fontSize="24"
          fontWeight="800"
          letterSpacing="3"
          className="font-sans uppercase"
        >
          <textPath href="#populerWave" startOffset="3%">
            RESEP POPULER &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; RESEP POPULER
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; RESEP POPULER
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; RESEP POPULER
          </textPath>
        </text>
      </svg>
    </div>
  );
}