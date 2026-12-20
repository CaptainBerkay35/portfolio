import { useEffect, useId, useRef, useState } from "react";

// Ophion giriş görselindeki spiralin SVG ile yeniden kurulmuş hâli.
// Geometri modül yüklenirken bir kez hesaplanır; animasyonlar yalnızca CSS
// transform (rotate) ile çalışır, böylece tarayıcı katmanları yeniden çizmeden döndürür.

const CENTER = 100;
const OUTER_RADIUS = 62;
const INNER_RADIUS = 21;
const TURNS = 1.45;
const START_ANGLE = -Math.PI * 0.8; // dış uç sol üstte başlar

const buildSpiralPath = () => {
  const steps = 160;
  const sweep = TURNS * Math.PI * 2;
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    // Hafif yavaşlayan yarıçap: dış tur geniş, iç kıvrım daha sıkı
    const radius = OUTER_RADIUS - (OUTER_RADIUS - INNER_RADIUS) * Math.pow(t, 0.92);
    const angle = START_ANGLE + sweep * t;
    points.push(
      `${(CENTER + radius * Math.cos(angle)).toFixed(2)} ${(CENTER + radius * Math.sin(angle)).toFixed(2)}`
    );
  }
  return `M ${points[0]} L ${points.slice(1).join(" ")}`;
};

const SPIRAL_PATH = buildSpiralPath();

const OphionCover = ({ className = "" }) => {
  const rootRef = useRef(null);
  // Kart ve detay penceresi aynı anda render ettiğinde SVG id'leri çakışmasın
  const uid = useId().replace(/:/g, "");
  const glowId = `ophion-glow-${uid}`;
  const fillId = `ophion-fill-${uid}`;
  // IntersectionObserver yoksa animasyon hiç durdurulmaz
  const [isPaused, setIsPaused] = useState(() => typeof IntersectionObserver !== "undefined");

  // Kapak görünür alan dışındayken animasyonları duraklat
  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setIsPaused(!entry.isIntersecting), {
      rootMargin: "100px 0px",
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-paused={isPaused}
      className={`ophion-cover absolute inset-0 overflow-hidden ${className}`}
      style={{
        background:
          "radial-gradient(ellipse 60% 70% at 50% 50%, rgba(118, 0, 184, 0.30), transparent 70%)," +
          "radial-gradient(ellipse 80% 90% at 85% 100%, rgba(187, 53, 255, 0.12), transparent 60%)," +
          "radial-gradient(ellipse 90% 90% at 10% 0%, #1c0624, transparent 70%)," +
          "#0d0412",
      }}
    >
      {/* Kare sahne: kartın yüksekliğine göre ölçeklenir, her oranda ortada kalır */}
      <div className="absolute left-1/2 top-1/2 h-[88%] max-h-[92vw] aspect-square -translate-x-1/2 -translate-y-1/2">
        {/* İkinci yörünge: belli belirsiz kesikli, ters yönde 28 sn */}
        <div className="ophion-anim absolute inset-0 animate-ophion-orbit-reverse motion-reduce:animate-none">
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <circle
              cx={CENTER}
              cy={CENTER}
              r="94"
              fill="none"
              stroke="#d9b8ff"
              strokeOpacity="0.14"
              strokeWidth="0.5"
              strokeDasharray="1.5 5"
            />
          </svg>
        </div>

        {/* İlk yörünge ve ışık noktası: 18 sn */}
        <div className="ophion-anim absolute inset-0 animate-ophion-orbit motion-reduce:animate-none">
          <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible">
            <defs>
              <radialGradient id={glowId}>
                <stop offset="0%" stopColor="#e6d4ff" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#e6d4ff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle
              cx={CENTER}
              cy={CENTER}
              r="83"
              fill="none"
              stroke="#d9b8ff"
              strokeOpacity="0.16"
              strokeWidth="0.5"
            />
            <circle cx={CENTER + 83 * Math.cos(-Math.PI / 4)} cy={CENTER + 83 * Math.sin(-Math.PI / 4)} r="5" fill={`url(#${glowId})`} />
            <circle cx={CENTER + 83 * Math.cos(-Math.PI / 4)} cy={CENTER + 83 * Math.sin(-Math.PI / 4)} r="1.6" fill="#e6d4ff" />
          </svg>
        </div>

        {/* Spiral: kendi merkezi etrafında 38 sn'de bir tur */}
        <div className="ophion-anim absolute inset-0 animate-ophion-spiral motion-reduce:animate-none">
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <defs>
              <linearGradient id={fillId} x1="0.15" y1="0.1" x2="0.9" y2="0.95">
                <stop offset="0%" stopColor="#5a0090" />
                <stop offset="30%" stopColor="#7600B8" />
                <stop offset="65%" stopColor="#A31EEA" />
                <stop offset="100%" stopColor="#BB35FF" />
              </linearGradient>
            </defs>
            <path
              d={SPIRAL_PATH}
              fill="none"
              stroke={`url(#${fillId})`}
              strokeWidth="17"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default OphionCover;
