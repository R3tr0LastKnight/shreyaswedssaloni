import type { FunctionItem } from "@/lib/data";

export function Ganesh({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`ganesh ${className}`}
      viewBox="0 0 120 120"
      role="img"
      aria-label="Ganesh ji"
    >
      <circle
        cx="60"
        cy="60"
        r="56.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity=".75"
      />
      <circle
        cx="60"
        cy="60"
        r="51"
        fill="none"
        stroke="currentColor"
        strokeWidth=".5"
        strokeDasharray="1 3.2"
        opacity=".7"
      />
      <image href="/ganesh-ornament.png" x="0" y="0" width="120" height="120" preserveAspectRatio="none" />
    </svg>
  );
}

export function Rose({
  className = "",
  tone = "wine",
}: {
  className?: string;
  tone?: "wine" | "blush";
}) {
  const c = tone === "wine" ? "#6e1f2f" : "#c98a8f";
  return (
    <svg
      className={`rose ${className}`}
      viewBox="0 0 200 200"
      aria-hidden="true"
    >
      <g fill={c}>
        <path
          opacity=".55"
          d="M100 12c26 0 41 15 44 30 20 2 34 18 34 38 0 14-7 24-16 29 9 5 14 14 14 25 0 22-19 36-42 34-8 12-20 20-34 20s-26-8-34-20c-23 2-42-12-42-34 0-11 5-20 14-25-9-5-16-15-16-29 0-20 14-36 34-38 3-15 18-30 44-30Z"
        />
        <path
          opacity=".7"
          d="M100 32c17 0 28 8 32 18 14 2 24 12 24 24 0 9-5 16-12 19-3 1-4 5-1 7 7 4 11 10 11 17 0 14-13 23-29 21-5 9-14 15-25 15s-20-6-25-15c-16 2-29-7-29-21 0-7 4-13 11-17 3-2 2-6-1-7-7-3-12-10-12-19 0-12 10-22 24-24 4-10 15-18 32-18Z"
        />
        <path
          opacity=".85"
          d="M100 48c11 0 18 5 21 12 9 1 16 8 16 16 0 6-4 11-9 13-3 1-3 4-1 6 4 3 7 7 7 12 0 9-9 15-19 14-4 6-9 10-15 10s-11-4-15-10c-10 1-19-5-19-14 0-5 3-9 7-12 2-2 2-5-1-6-5-2-9-7-9-13 0-8 7-15 16-16 3-7 10-12 21-12Z"
        />
        <path
          opacity=".95"
          d="M100 64c7 0 12 3 14 8 6 2 9 6 9 11 0 3-2 6-5 8-2 1-2 3-1 5 3 2 4 5 4 8 0 6-5 10-11 9-2 4-6 7-10 7s-8-3-10-7c-6 1-11-3-11-9 0-3 1-6 4-8 1-2 1-4-1-5-3-2-5-5-5-8 0-5 3-9 9-11 2-5 7-8 14-8Z"
        />
        <path
          opacity="1"
          d="M100 80c5 0 9 3 10 8 2 3 1 7-2 9 2 3 1 7-2 9-2 2-4 2-6 1-2 4-7 4-9 0-2 1-4 1-6-1-3-2-4-6-2-9-3-2-4-6-2-9 1-5 5-8 10-8Z"
        />
        <path opacity=".7" d="M100 92c2 1 3 3 2 5s-3 4-5 3-4-3-3-5 4-4 6-3Z" />
        <path
          opacity=".4"
          d="M27 118c-6 8-9 17-8 26 9 0 18-3 25-8-4-7-10-13-17-18Zm146-4c7 8 10 17 9 26-9 0-18-3-25-8 4-7 10-13 16-18Z"
        />
      </g>
      <g fill="#3f6b4f" opacity=".55">
        <path d="M100 176c-2-14 4-24 15-29-1 12-6 22-15 29Z" />
        <path d="M98 176c1-12-4-20-13-24 1 10 5 18 13 24Z" />
      </g>
    </svg>
  );
}

export function Arrow({
  direction = "right",
  external = false,
}: {
  direction?: "left" | "right";
  external?: boolean;
}) {
  return (
    <svg className="arrow-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={
          external
            ? "M7 17 17 7M8 7h9v9"
            : direction === "left"
              ? "M19 12H5m0 0 6-6m-6 6 6 6"
              : "M5 12h14m0 0-6-6m6 6-6 6"
        }
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const garlandStrands = [
  { y: 34, depth: 46, flowers: 9, offset: 0 },
  { y: 18, depth: 60, flowers: 11, offset: 1 },
  { y: 44, depth: 34, flowers: 7, offset: 2 },
];

export function Garland() {
  const flowers: {
    left: number;
    top: number;
    size: number;
    sway: number;
    delay: number;
  }[] = [];
  garlandStrands.forEach((strand, s) => {
    for (let i = 0; i < strand.flowers; i += 1) {
      const t = (i + 0.5) / strand.flowers;
      const sag = Math.sin(Math.PI * t) * strand.depth;
      flowers.push({
        left: 4 + t * 92 + (s - 1) * 1.5,
        top: strand.y + sag,
        size: 15 + (i % 3) * 2.2 - s,
        sway: (i + s) % 2 ? 1 : -1,
        delay: (i * 0.13 + s * 0.4) % 2.4,
      });
    }
  });
  return (
    <div className="garland" aria-hidden="true">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="garland-threads"
      >
        {garlandStrands.map((s, i) => (
          <path
            key={i}
            d={`M0 ${s.y} Q 50 ${s.y + s.depth * 2.4} 100 ${s.y + 2}`}
            fill="none"
            stroke="#8a6a35"
            strokeWidth=".18"
            opacity=".5"
          />
        ))}
      </svg>
      {flowers.map((f, i) => (
        <span
          key={i}
          className="marigold"
          style={
            {
              left: `${f.left}%`,
              top: `${f.top}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              "--sway": f.sway,
              animationDelay: `${f.delay}s`,
              backgroundColor:
                i % 5 === 0 ? "#d98a2b" : i % 3 === 0 ? "#e2a13a" : "#e8b044",
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

const petalSeeds = [
  [8, 0, 13, 11],
  [21, 3, 10, 9],
  [34, 1, 16, 13],
  [52, 4, 11, 10],
  [66, 0, 14, 12],
  [79, 2, 9, 9],
  [90, 5, 13, 11],
  [15, 6, 12, 14],
  [46, 2, 9, 8],
  [73, 6, 12, 13],
  [29, 4, 8, 9],
  [86, 1, 10, 10],
];

export function PetalRain() {
  return (
    <div className="petal-rain" aria-hidden="true">
      {petalSeeds.map(([left, delay, duration, size], i) => (
        <b
          key={i}
          style={
            {
              left: `${left}%`,
              width: `${size}px`,
              height: `${size * 1.4}px`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              "--spin": `${i % 2 ? 280 : -240}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <span className={`ornament ${className}`} aria-hidden="true">
      <i />
      <svg viewBox="0 0 24 24">
        <path d="M12 2c1.2 5 3 7.8 8 10-5 2.2-6.8 5-8 10-1.2-5-3-7.8-8-10 5-2.2 6.8-5 8-10Z" />
      </svg>
      <i />
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  note,
}: {
  eyebrow: string;
  title: string;
  note: string;
}) {
  return (
    <header className="section-title">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="section-note">{note}</p>
      <Ornament />
    </header>
  );
}

function Scene({ scene }: { scene: FunctionItem["scene"] }) {
  const stroke = "rgba(248, 232, 199, .82)";
  switch (scene) {
    case "mehendi":
      return (
        <g
          fill="none"
          stroke={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M118 190c-8-22-6-42 4-58 8-13 10-27 5-41 14 6 22 18 22 33 0 8-2 14-6 20 11 5 17 15 17 26 0 14-9 24-23 24h-8"
            strokeWidth="1.3"
          />
          <path
            d="M132 106c8-8 15-8 21 0M124 128c6-5 12-6 18-2M119 156c8-6 16-6 24 0M122 176c7-5 14-5 21 0"
            strokeWidth="1"
            opacity=".7"
          />
          <path
            d="M190 96c-16 0-28 12-28 27 0 17 15 27 31 22 8-3 13-9 15-17"
            strokeWidth="1"
          />
          <circle cx="178" cy="118" r="4" strokeWidth="1" />
          <circle cx="86" cy="70" r="2" fill={stroke} stroke="none" />
          <circle cx="102" cy="56" r="1.4" fill={stroke} stroke="none" />
          <circle cx="215" cy="150" r="1.6" fill={stroke} stroke="none" />
          <path
            d="M62 150c14-10 26-24 34-40M58 168c18-12 30-26 38-42"
            strokeWidth=".7"
            opacity=".45"
          />
        </g>
      );
    case "haldi":
      return (
        <g fill="none" stroke={stroke} strokeLinecap="round">
          <g opacity=".55">
            {Array.from({ length: 9 }).map((_, i) => (
              <path
                key={i}
                d={`M84 108 ${Math.round(84 + Math.cos((i / 9) * Math.PI * 2) * 54)} ${Math.round(108 + Math.sin((i / 9) * Math.PI * 2) * 54)}`}
                strokeWidth=".8"
              />
            ))}
          </g>
          {[
            [84, 108, 21],
            [118, 96, 13],
            [64, 74, 10],
            [96, 58, 8],
            [142, 120, 9],
            [54, 128, 8],
          ].map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r} strokeWidth="1.2" />
              <circle
                cx={cx}
                cy={cy}
                r={r * 0.55}
                strokeWidth=".8"
                opacity=".75"
              />
              <circle
                cx={cx}
                cy={cy}
                r={r * 0.2}
                fill={stroke}
                stroke="none"
                opacity=".8"
              />
            </g>
          ))}
          <path
            d="M150 168c14-10 32-16 48-17M54 176c-2-16 4-30 16-40"
            strokeWidth=".7"
            opacity=".5"
          />
          <path d="M74 186c10-8 26-8 38 0" strokeWidth="1" opacity=".6" />
        </g>
      );
    case "mayan":
      return (
        <g fill="none" stroke={stroke} strokeLinecap="round">
          <path d="M72 188V96h78v92M62 96h98" strokeWidth="1.2" />
          <path d="M86 188v-72m50 72v-72" strokeWidth=".7" opacity=".55" />
          <path d="M62 96c10-18 38-26 49-26s39 8 49 26" strokeWidth="1.1" />
          <path d="M92 132h38v30c-12 8-26 8-38 0v-30Z" strokeWidth="1" />
          <path d="M111 132v30m-19-15h38" strokeWidth=".7" opacity=".6" />
          <path
            d="M160 70c0 10-4 18-10 24m-80-24c0 10 4 18 10 24"
            strokeWidth=".8"
            opacity=".5"
          />
          <g fill={stroke} stroke="none" opacity=".85">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <circle key={i} cx={62 + i * 16} cy={96 + (i % 2) * 7} r="3" />
            ))}
          </g>
        </g>
      );
    case "sehra":
      return (
        <g fill="none" stroke={stroke} strokeLinecap="round">
          <path
            d="M66 118c0-26 22-44 46-44s46 18 46 44c0 8-6 12-14 10-8 14-20 22-32 22s-24-8-32-22c-8 2-14-2-14-10Z"
            strokeWidth="1.2"
          />
          <path
            d="M84 118c8-12 18-18 28-18s20 6 28 18M78 126c10 10 22 16 34 16s24-6 34-16"
            strokeWidth=".8"
            opacity=".6"
          />
          <path
            d="M112 74c5-12 11-20 18-26 6 6 10 14 11 23 5-3 9-7 12-12 1 16-4 28-14 36"
            strokeWidth="1.1"
          />
          <path
            d="M112 74c-5-10-11-17-18-22-5 6-8 12-9 19"
            strokeWidth=".9"
            opacity=".7"
          />
          <circle cx="112" cy="86" r="4" strokeWidth="1" />
          <path
            d="M78 166h68"
            strokeWidth=".8"
            strokeDasharray="2 5"
            opacity=".6"
          />
          <g fill={stroke} stroke="none" opacity=".8">
            <circle cx="70" cy="58" r="1.5" />
            <circle cx="150" cy="50" r="1.2" />
            <circle cx="164" cy="78" r="1" />
          </g>
        </g>
      );
    case "sangeet":
      return (
        <g fill="none" stroke={stroke} strokeLinecap="round">
          <circle cx="82" cy="70" r="9" strokeWidth="1.2" />
          <path
            d="M82 79v40m0-30-15 16m15-16 16 18M82 119l-13 26m13-26 14 26"
            strokeWidth="1.2"
          />
          <circle cx="128" cy="88" r="8" strokeWidth="1.2" />
          <path
            d="M128 96v32m0-25-13 12m13-12 14-12M128 128l-11 22m11-22 12 22"
            strokeWidth="1.2"
          />
          <path
            d="M56 152c12-10 24 10 36 0s24 10 36 0 24 10 36 0"
            strokeWidth=".9"
            opacity=".65"
          />
          <path
            d="M48 40 70 148M188 40 164 148"
            strokeWidth=".5"
            opacity=".3"
          />
          <g fill={stroke} stroke="none" opacity=".9">
            <circle cx="52" cy="96" r="1.4" />
            <circle cx="186" cy="80" r="1.6" />
            <circle cx="160" cy="46" r="1" />
            <circle cx="44" cy="128" r="1" />
          </g>
        </g>
      );
    case "carnival":
      return (
        <g fill="none" stroke={stroke} strokeLinecap="round">
          <circle cx="108" cy="110" r="42" strokeWidth="1.2" />
          <circle cx="108" cy="110" r="5" strokeWidth="1" />
          <g strokeWidth=".8" opacity=".8">
            <path d="M108 68v84M66 110h84M79 81l58 58M137 81l-58 58" />
          </g>
          <g strokeWidth="1.1">
            <path d="M108 68v-18m-40 96-18 22m98-22 18 22" />
          </g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle
              key={i}
              cx={66 + i * 17}
              cy={68 + (i % 2) * 4}
              r="3.4"
              strokeWidth="1"
              opacity=".9"
            />
          ))}
          <path
            d="M156 150c8-10 16-8 18 2 8-8 16-2 14 8"
            strokeWidth=".9"
            opacity=".7"
          />
          <path d="M52 60c10-6 18-6 28 0" strokeWidth=".7" opacity=".45" />
          <g fill={stroke} stroke="none" opacity=".8">
            <circle cx="66" cy="128" r="1.5" />
            <circle cx="170" cy="92" r="1.2" />
            <circle cx="156" cy="182" r="1" />
          </g>
        </g>
      );
    default:
      return (
        <g fill="none" stroke={stroke} strokeLinecap="round">
          <path d="M52 182V112h116v70M44 112h132" strokeWidth="1.1" />
          <path d="M44 112c12-24 48-34 64-34s52 10 64 34" strokeWidth="1.2" />
          <path
            d="M64 112v-36m84 36v-36M64 76h84"
            strokeWidth=".8"
            opacity=".6"
          />
          <path d="M98 182v-46h24v46" strokeWidth="1" />
          <path
            d="M84 182c0-30 12-44 26-44s26 14 26 44"
            strokeWidth=".8"
            opacity=".7"
          />
          <path d="M110 176c-9-8-9-20 0-27 9 7 9 19 0 27Z" strokeWidth="1.1" />
          <path d="M110 158v10" strokeWidth=".9" />
          <path
            d="M92 152c6 2 10 6 12 12m24-12c-6 2-10 6-12 12"
            strokeWidth=".8"
            opacity=".6"
          />
          <g fill={stroke} stroke="none" opacity=".85">
            <circle cx="42" cy="52" r="1.3" />
            <circle cx="176" cy="44" r="1.5" />
            <circle cx="156" cy="70" r="1" />
            <circle cx="60" cy="96" r="1" />
            <circle cx="96" cy="40" r=".9" />
            <circle cx="186" cy="110" r=".9" />
          </g>
          <path d="M62 64l2 5m-2 0 2-5" strokeWidth=".7" opacity=".5" />
        </g>
      );
  }
}

export function EventScene({
  item,
  index,
}: {
  item: FunctionItem;
  index: number;
}) {
  return (
    <div
      className="event-scene"
      style={{
        background: `radial-gradient(120% 90% at 30% 12%, ${item.art[1]}, ${item.art[0]} 70%)`,
      }}
    >
      <img className="event-photo" src={item.image} alt="" />
      <svg viewBox="0 0 220 220" aria-hidden="true" className="event-veil">
        <defs>
          <pattern
            id={`jaali-${index}`}
            width="26"
            height="26"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <path
              d="M13 0 26 13 13 26 0 13Z"
              fill="none"
              stroke="rgba(248,232,199,.13)"
              strokeWidth=".6"
            />
            <circle
              cx="13"
              cy="13"
              r="2"
              fill="none"
              stroke="rgba(248,232,199,.1)"
              strokeWidth=".5"
            />
          </pattern>
          <radialGradient id={`glow-${index}`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="rgba(248,232,199,.24)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>
        <rect width="220" height="220" fill={`url(#jaali-${index})`} />
        <rect width="220" height="220" fill={`url(#glow-${index})`} />
        <g className={`scene-motif scene-${item.scene}`}>
          <Scene scene={item.scene} />
        </g>
        <path
          d="M0 208c40-10 70-10 110 0s80 10 110 0"
          fill="none"
          stroke="rgba(248, 232, 199, .4)"
          strokeWidth=".7"
        />
      </svg>
      <span className="event-scene-glow" />
    </div>
  );
}
