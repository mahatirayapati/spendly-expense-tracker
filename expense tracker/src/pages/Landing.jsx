import {
  useId,
  useSyncExternalStore,
  useState,
  useEffect,
  useRef,
} from "react";
import {
  useTransform,
  motion,
  motionValue,
  useScroll,
  useMotionValue,
  useSpring,
  useReducedMotion,
  useMotionValueEvent,
  AnimatePresence,
  MotionConfig,
} from "motion/react";
import {
  X,
  Menu,
  ArrowRight,
  Check,
  ArrowDownLeft,
  ArrowUpRight,
  Wallet,
  ReceiptText,
  ListChecks,
  Shapes,
  ChartNoAxesCombined,
  Eye,
  ScanSearch,
  PiggyBank,
  Repeat,
  TrendingUp,
} from "lucide-react";
import "../App.css";

function Coin({ symbol: e = "₹" }) {
  let t = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 120 132" aria-hidden="true">
      <defs>
        <linearGradient id={`${t}e`} x1="0" x2="1">
          <stop offset="0" stopColor="#6e4511" />
          <stop offset=".3" stopColor="#d99d3c" />
          <stop offset=".55" stopColor="#8a5a1a" />
          <stop offset="1" stopColor="#52320c" />
        </linearGradient>
        <radialGradient id={`${t}f`} cx=".32" cy=".25" r=".9">
          <stop offset="0" stopColor="#fff4c9" />
          <stop offset=".38" stopColor="#f4c76a" />
          <stop offset=".78" stopColor="#c58a2c" />
          <stop offset="1" stopColor="#8b5b17" />
        </radialGradient>
        <linearGradient id={`${t}r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1bd" />
          <stop offset=".5" stopColor="#a8701f" />
          <stop offset="1" stopColor="#ffdc8a" />
        </linearGradient>
      </defs>
      <path d="M4 60v12a56 56 0 0 0 112 0V60z" fill={`url(#${t}e)`} />
      <path
        d="M12 91v10M24 105v10M40 114v11M60 117v11M80 114v11M96 105v10M108 91v10"
        stroke="#f4c76a"
        strokeOpacity=".35"
        strokeWidth="3"
      />
      <circle cx="60" cy="60" r="56" fill={`url(#${t}f)`} />
      <circle
        cx="60"
        cy="60"
        r="53"
        fill="none"
        stroke={`url(#${t}r)`}
        strokeWidth="5"
      />
      <circle
        cx="60"
        cy="60"
        r="43"
        fill="none"
        stroke="#7d4f12"
        strokeOpacity=".55"
        strokeWidth="2"
      />
      <circle
        cx="60"
        cy="60"
        r="47.5"
        fill="none"
        stroke="#fff0b8"
        strokeOpacity=".7"
        strokeWidth="2.4"
        strokeDasharray="0.1 7"
        strokeLinecap="round"
      />
      <text
        x="61.5"
        y="81"
        textAnchor="middle"
        fontSize="60"
        fontWeight="700"
        fill="#fff1bd"
        fontFamily="Sora, system-ui, sans-serif"
      >
        {e}
      </text>
      <text
        x="60"
        y="79.5"
        textAnchor="middle"
        fontSize="60"
        fontWeight="700"
        fill="#8f5c16"
        fontFamily="Sora, system-ui, sans-serif"
      >
        {e}
      </text>
      <path
        d="M18 46C27 18 62 6 90 20 62 20 34 34 18 46z"
        fill="#fff"
        opacity=".35"
      />
    </svg>
  );
}

function FlatCoin() {
  let e = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 120 66" aria-hidden="true">
      <defs>
        <linearGradient id={`${e}e`} x1="0" x2="1">
          <stop offset="0" stopColor="#6e4511" />
          <stop offset=".3" stopColor="#f0bc5c" />
          <stop offset=".6" stopColor="#9a661f" />
          <stop offset="1" stopColor="#52320c" />
        </linearGradient>
        <radialGradient id={`${e}f`} cx=".35" cy=".25" r=".85">
          <stop offset="0" stopColor="#fff4c9" />
          <stop offset=".5" stopColor="#f4c76a" />
          <stop offset="1" stopColor="#b37a24" />
        </radialGradient>
      </defs>
      <path
        d="M4 26v18c0 12 25 22 56 22s56-10 56-22V26z"
        fill={`url(#${e}e)`}
      />
      <path
        d="M14 37v17M27 42v18M43 46v18M60 48v18M77 46v18M93 42v18M106 37v17"
        stroke="#ffe3a0"
        strokeOpacity=".35"
        strokeWidth="2.5"
      />
      <ellipse
        cx="60"
        cy="26"
        rx="56"
        ry="22"
        fill={`url(#${e}f)`}
        stroke="#ffe6a3"
        strokeWidth="1.5"
      />
      <ellipse
        cx="60"
        cy="26"
        rx="42"
        ry="15.5"
        fill="none"
        stroke="#8f5c16"
        strokeOpacity=".7"
        strokeWidth="1.5"
      />
      <text
        transform="translate(60 35) scale(1 .5)"
        textAnchor="middle"
        fontSize="48"
        fontWeight="700"
        fill="#8f5c16"
        fontFamily="Sora, system-ui, sans-serif"
      >
        ₹
      </text>
    </svg>
  );
}

function Banknote({ tone: e = "violet" }) {
  let t = useId().replace(/:/g, ""),
    [n, r, i] =
      e === "violet"
        ? ["#4b2b8f", "#8a5fe0", "#2c1858"]
        : ["#6a4a8c", "#c79a62", "#3a2352"];
  return (
    <svg viewBox="0 0 240 120" aria-hidden="true">
      <defs>
        <linearGradient id={`${t}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={n} />
          <stop offset=".5" stopColor={r} />
          <stop offset="1" stopColor={i} />
        </linearGradient>
        <linearGradient id={`${t}s`} x1="0" x2="1">
          <stop offset=".25" stopColor="#fff" stopOpacity="0" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".65" stopColor="#000" stopOpacity=".18" />
          <stop offset=".85" stopColor="#fff" stopOpacity=".1" />
        </linearGradient>
      </defs>
      <path
        d="M4 16C50 0 90 4 124 14s76 12 112-4v94c-36 16-78 14-112 4S50 94 4 110z"
        fill={`url(#${t}g)`}
      />
      <path
        d="M13 24c38-12 74-9 108 1s68 11 106-1v72c-36 12-72 11-106 1s-70-13-108-1z"
        fill="none"
        stroke="#f4c76a"
        strokeOpacity=".65"
        strokeWidth="1.2"
      />
      <g fill="none" stroke="#efe5ff" strokeOpacity=".22">
        {[0, 30, 60, 90, 120, 150].map((e) => (
          <ellipse
            key={e}
            cx="120"
            cy="62"
            rx="36"
            ry="14"
            transform={`rotate(${e} 120 62)`}
          />
        ))}
        <path d="M20 40q25-12 50 0t50 0 50 0 50 0M20 84q25-12 50 0t50 0 50 0 50 0" />
      </g>
      <circle
        cx="120"
        cy="62"
        r="19"
        fill="#1d1038"
        fillOpacity=".55"
        stroke="#f4c76a"
      />
      <text
        x="120"
        y="71"
        textAnchor="middle"
        fontSize="25"
        fontWeight="700"
        fill="#ffdc8a"
        fontFamily="Sora, system-ui, sans-serif"
      >
        ₹
      </text>
      <g
        fill="#fbf3dc"
        fontFamily="Sora, system-ui, sans-serif"
        fontWeight="700"
      >
        <text x="24" y="43" fontSize="14">
          500
        </text>
        <text x="216" y="91" fontSize="14" textAnchor="end">
          500
        </text>
        <text x="24" y="91" fontSize="8" letterSpacing="3" opacity=".8">
          SPENDLY
        </text>
      </g>
      <path
        d="M4 16C50 0 90 4 124 14s76 12 112-4v94c-36 16-78 14-112 4S50 94 4 110z"
        fill={`url(#${t}s)`}
      />
    </svg>
  );
}

const BAR_SCENES = [0, 1, 2, 3, 4];

const GRAPH_X = [0, 160, 320, 480, 640, 800, 960, 1120, 1280, 1440];

const GRAPH_Y = [
  [720, 690, 705, 610, 640, 520, 560, 430, 450, 330],
  [640, 590, 650, 540, 580, 500, 540, 440, 470, 400],
  [780, 750, 770, 720, 750, 700, 730, 690, 710, 660],
  [820, 780, 740, 690, 620, 560, 470, 390, 290, 180],
  [760, 720, 735, 660, 670, 590, 600, 520, 500, 430],
];

const LINE_PATHS = GRAPH_Y.map((e) =>
  e.reduce(
    (t, n, r) =>
      r === 0
        ? `M${GRAPH_X[0]} ${n}`
        : `${t} C${GRAPH_X[r] - 80} ${e[r - 1]} ${GRAPH_X[r] - 80} ${n} ${GRAPH_X[r]} ${n}`,
    "",
  ),
);

const AREA_PATHS = LINE_PATHS.map((e) => `${e} L1440 900 L0 900 Z`);

function GraphBar({ i: e, scene: t }) {
  let n = useTransform(
      t,
      BAR_SCENES,
      GRAPH_Y.map((t) => (900 - t[e]) * 0.55),
    ),
    r = useTransform(n, (e) => 900 - e);
  return (
    <motion.rect
      x={GRAPH_X[e] + 50}
      width="46"
      rx="8"
      y={r}
      height={n}
      fill="url(#bg-bar)"
    />
  );
}

function BackdropGraph({ scene: e, progress: t, mobile: n }) {
  let r = useTransform(e, BAR_SCENES, LINE_PATHS),
    i = useTransform(e, BAR_SCENES, AREA_PATHS),
    a = useTransform(e, BAR_SCENES, [30, -20, 20, 50, 30]),
    o = useTransform(
      t,
      BAR_SCENES,
      n ? [0.4, 0.45, 0.2, 0.5, 0.45] : [0.55, 0.85, 0.3, 0.9, 0.7],
    );
  return (
    <motion.svg
      className="backdrop-graph"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      style={{
        opacity: o,
      }}
    >
      <defs>
        <linearGradient id="bg-line" x1="0" x2="1">
          <stop offset="0" stopColor="#7045c5" stopOpacity="0" />
          <stop offset=".45" stopColor="#a477ff" />
          <stop offset="1" stopColor="#f4c76a" />
        </linearGradient>
        <linearGradient id="bg-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a477ff" stopOpacity=".22" />
          <stop offset="1" stopColor="#a477ff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bg-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7045c5" stopOpacity=".3" />
          <stop offset="1" stopColor="#7045c5" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="#a477ff" strokeOpacity=".09">
        {[180, 330, 480, 630, 780].map((e) => (
          <path key={e} d={`M0 ${e}H1440`} />
        ))}
      </g>
      {GRAPH_X.slice(0, 9).map((t, n) => (
        <GraphBar key={n} i={n} scene={e} />
      ))}
      <motion.path
        d={i}
        fill="url(#bg-area)"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 2,
          duration: 1.2,
        }}
      />
      <motion.g
        style={{
          y: a,
        }}
      >
        <motion.path
          d={r}
          fill="none"
          stroke="#a477ff"
          strokeOpacity=".2"
          strokeWidth="1.5"
        />
      </motion.g>
      {[
        [10, 0.12],
        [3, 1],
      ].map(([e, t]) => (
        <motion.path
          key={e}
          d={r}
          fill="none"
          stroke="url(#bg-line)"
          strokeWidth={e}
          strokeOpacity={t}
          strokeLinecap="round"
          initial={{
            pathLength: 0,
          }}
          animate={{
            pathLength: 1,
          }}
          transition={{
            duration: 2.4,
            delay: 0.7,
            ease: "easeInOut",
          }}
        />
      ))}
    </motion.svg>
  );
}

const pointerX = motionValue(0);

const pointerY = motionValue(0);

function useMediaQuery(e) {
  return useSyncExternalStore(
    (t) => {
      let n = window.matchMedia(e);
      return (
        n.addEventListener("change", t),
        () => n.removeEventListener("change", t)
      );
    },
    () => window.matchMedia(e).matches,
  );
}

const useFinePointer = () =>
  useMediaQuery("(hover: hover) and (pointer: fine)");

function useViewport() {
  let [e, t] = useState(() => ({
    w: window.innerWidth,
    h: window.innerHeight,
  }));
  return (
    useEffect(() => {
      let e = () =>
        t((e) => {
          let t = window.innerWidth,
            n = window.innerHeight;
          return t === e.w && Math.abs(n - e.h) < 120
            ? e
            : {
                w: t,
                h: n,
              };
        });
      return (
        window.addEventListener("resize", e),
        () => window.removeEventListener("resize", e)
      );
    }, []),
    e
  );
}

const SECTION_IDS = ["home", "about", "features", "benefits", "cta"];

const SCENES = [0, 1, 2, 3, 4];

const COINS = [
  {
    size: 170,
    level: 0,
    depth: 34,
    from: [300, -200],
    d: [
      [71, 40, 1.1, -14, 1],
      [95, 20, 0.7, 30, 0.9],
      [97, 16, 0.55, 70, 0.45],
      [76, 78, 0.82, 0, 1],
      [17, 34, 0.9, -20, 1],
    ],
    m: [
      [74, 73, 0.62, -14, 1],
      [92, 12, 0.4, 30, 0.5],
      [96, 8, 0.3, 70, 0.25],
      [78, 92, 0.52, 0, 0.75],
      [11, 15, 0.4, -20, 0.8],
    ],
  },
  {
    size: 118,
    level: 1,
    depth: 22,
    from: [-260, 220],
    d: [
      [58, 68, 1, 18, 1],
      [4, 74, 0.8, -30, 0.85],
      [3, 70, 0.65, -60, 0.4],
      [76, 78, 1.18, 0, 1],
      [83, 30, 1.05, 24, 1],
    ],
    m: [
      [27, 82, 0.6, 18, 1],
      [6, 78, 0.45, -30, 0.4],
      [3, 70, 0.35, -60, 0.2],
      [78, 92, 0.75, 0, 0.75],
      [90, 17, 0.42, 24, 0.8],
    ],
  },
  {
    size: 92,
    level: 2,
    depth: 48,
    from: [220, 260],
    d: [
      [88, 70, 1, 32, 1],
      [93, 82, 0.9, 80, 0.8],
      [96, 80, 0.7, 120, 0.4],
      [76, 78, 1.51, 0, 1],
      [76, 72, 1.05, -12, 1],
    ],
    m: [
      [88, 86, 0.6, 32, 1],
      [95, 86, 0.5, 80, 0.35],
      [97, 86, 0.4, 120, 0.2],
      [78, 92, 0.96, 0, 0.75],
      [82, 64, 0.55, -12, 0.8],
    ],
  },
  {
    size: 70,
    level: 3,
    depth: 14,
    from: [80, -320],
    d: [
      [52, 19, 1, -28, 0.9],
      [47, 6, 0.8, 20, 0.6],
      [4, 18, 0.8, 60, 0.4],
      [76, 78, 1.98, 0, 1],
      [25, 73, 1.15, 28, 1],
    ],
    m: [
      [62, 11, 0.6, -28, 0.6],
      [50, 4, 0.5, 20, 0.3],
      [4, 18, 0.5, 60, 0.2],
      [78, 92, 1.26, 0, 0.75],
      [18, 66, 0.7, 28, 0.8],
    ],
  },
  {
    size: 54,
    level: 4,
    depth: 60,
    from: [320, 80],
    desktopOnly: true,
    d: [
      [93, 24, 1, 40, 0.85],
      [5, 12, 1, -20, 0.6],
      [95, 50, 0.8, 10, 0.3],
      [76, 78, 2.57, 0, 1],
      [69, 13, 1, -30, 0.8],
    ],
  },
  {
    size: 46,
    level: 5,
    depth: 8,
    from: [-320, -80],
    desktopOnly: true,
    d: [
      [46, 86, 1, -40, 0.7],
      [8, 40, 0.8, 15, 0.5],
      [5, 92, 0.8, 50, 0.3],
      [76, 78, 3.02, 0, 1],
      [33, 15, 1, 36, 0.8],
    ],
  },
];

const NOTES = [
  {
    size: 290,
    depth: 18,
    tone: "violet",
    d: [
      [80, 19, 1, 14, 1],
      [101, 52, 0.8, -10, 0.7],
      [100, 44, 0.7, 24, 0.3],
      [89, 17, 0.7, -8, 0.8],
      [11, 64, 0.9, -16, 0.95],
    ],
    m: [
      [82, 65, 0.48, 14, 0.9],
      [100, 42, 0.4, -10, 0.25],
      [100, 44, 0.4, 24, 0.18],
      [90, 76, 0.4, -8, 0.35],
      [8, 64, 0.45, -16, 0.6],
    ],
  },
  {
    size: 240,
    depth: 40,
    tone: "gold",
    d: [
      [75, 79, 1, -12, 1],
      [-1, 28, 0.75, 18, 0.65],
      [0, 46, 0.7, -22, 0.3],
      [56, 76, 0.62, 10, 0.75],
      [89, 60, 0.95, 15, 0.95],
    ],
    m: [
      [52, 91, 0.5, -12, 0.95],
      [-2, 26, 0.4, 18, 0.25],
      [0, 46, 0.4, -22, 0.18],
      [48, 92, 0.4, 10, 0.3],
      [93, 66, 0.45, 15, 0.6],
    ],
  },
  {
    size: 170,
    depth: 10,
    tone: "violet",
    desktopOnly: true,
    d: [
      [50, 38, 0.7, -22, 0.45],
      [60, 96, 0.8, 8, 0.5],
      [88, 95, 0.8, -14, 0.25],
      [64, 22, 0.65, 16, 0.55],
      [50, 93, 0.85, -4, 0.65],
    ],
  },
];

function useScene() {
  let { scrollY: e } = useScroll(),
    t = useMotionValue([0, 1, 2, 3, 4]);
  return (
    useEffect(() => {
      let e = () => {
        let e = document.documentElement.scrollHeight - window.innerHeight,
          n = -1;
        t.set(
          SECTION_IDS.map((t, r) => {
            let i = document.getElementById(t),
              a = i ? i.offsetTop : r * window.innerHeight;
            return (
              t === "cta" && (a = e),
              (n = Math.max(n + 1, Math.min(a, e))),
              n
            );
          }),
        );
      };
      e();
      let n = new ResizeObserver(e);
      return (
        n.observe(document.body),
        window.addEventListener("resize", e),
        () => {
          (n.disconnect(), window.removeEventListener("resize", e));
        }
      );
    }, [t]),
    useSpring(
      useTransform(() => {
        let n = e.get(),
          r = t.get();
        if (n <= r[0]) return 0;
        for (let e = 1; e < r.length; e++)
          if (n <= r[e]) return e - 1 + (n - r[e - 1]) / (r[e] - r[e - 1]);
        return r.length - 1;
      }),
      {
        stiffness: 60,
        damping: 22,
        restDelta: 0.001,
      },
    )
  );
}

function FloatingItem({
  item: e,
  index: t,
  scene: n,
  smoothX: r,
  smoothY: i,
  viewport: a,
  mobile: o,
  children: s,
  kind: c,
}) {
  let l = o ? e.m : e.d,
    u = o ? 1 : Math.min(1.15, Math.max(0.65, a.w / 1440)),
    d = e.size * u,
    f = c === "note" ? d / 2 : d * 1.1,
    p = useTransform(
      n,
      SCENES,
      l.map((e) => (e[0] / 100) * a.w - d / 2),
    ),
    m = e.level !== void 0,
    h = m ? e.level * (o ? 12 : 23 * u) : 0,
    g = useTransform(
      n,
      SCENES,
      l.map((e, t) => (e[1] / 100) * a.h - f / 2 - (t === 3 ? h : 0)),
    ),
    _ = useTransform(
      n,
      [2.35, 2.9, 3.1, 3.65],
      m ? [0, 1, 1, 0] : [0, 0, 0, 0],
    ),
    v = useTransform(_, (e) => 1 - e),
    y = useTransform(_, (t) => (t > 0.5 ? 70 + e.level : e.depth)),
    b = useTransform(
      n,
      SCENES,
      l.map((e) => e[2]),
    ),
    x = useTransform(
      n,
      SCENES,
      l.map((e) => e[3]),
    ),
    S = useTransform(
      n,
      SCENES,
      l.map((e) => e[4]),
    ),
    C = useTransform(() => r.get() * (e.depth + (22 - e.depth) * _.get())),
    w = useTransform(() => i.get() * (e.depth + (22 - e.depth) * _.get())),
    T = useTransform(() => r.get() * 28 * (1 - _.get())),
    ee = useTransform(() => i.get() * -22 * (1 - _.get())),
    E = e.from ?? [t % 2 ? 200 : -200, 120];
  return (
    <motion.div
      className="float"
      style={{
        width: d,
        height: f,
        x: p,
        y: g,
        scale: b,
        rotate: x,
        opacity: S,
        zIndex: y,
      }}
    >
      <motion.div
        initial={{
          x: E[0],
          y: E[1],
          opacity: 0,
          rotate: E[0] / 4,
        }}
        animate={{
          x: 0,
          y: 0,
          opacity: 1,
          rotate: 0,
        }}
        transition={{
          duration: 1.7,
          delay: 0.35 + t * 0.1,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <motion.div
          style={{
            x: C,
            y: w,
            rotateX: ee,
            rotateY: T,
            transformPerspective: 700,
          }}
        >
          <div
            className={`idle idle-${c}`}
            style={
              m
                ? void 0
                : {
                    animationDelay: `${-t * 1.7}s`,
                    animationDuration: `${7 + (t % 4)}s`,
                  }
            }
          >
            {m ? (
              <div className="coin-swap">
                <motion.div
                  style={{
                    opacity: v,
                  }}
                >
                  {s}
                </motion.div>
                <motion.div
                  className="coin-flat"
                  style={{
                    opacity: _,
                  }}
                >
                  <FlatCoin />
                </motion.div>
              </div>
            ) : (
              s
            )}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function Backdrop() {
  let e = useViewport(),
    t = e.w < 820,
    n = useReducedMotion(),
    r = useScene(),
    i = useMotionValue(0),
    a = n ? i : r,
    o = useSpring(pointerX, {
      stiffness: 50,
      damping: 18,
    }),
    s = useSpring(pointerY, {
      stiffness: 50,
      damping: 18,
    }),
    c = useTransform(a, SCENES, [1, 1.05, 1.09, 1.03, 1]),
    l = useTransform(r, SCENES, [0.9, 0.6, 0.4, 0.85, 1]),
    u = useTransform(a, SCENES, ["18%", "-30%", "-8%", "14%", "-14%"]),
    d = useTransform(r, SCENES, [0.35, 0.18, 0.12, 0.7, 0.55]),
    f = useTransform(r, SCENES, [0, 0.05, 0, 0.35, 0.2]),
    p = COINS.filter((e) => !t || !e.desktopOnly),
    m = NOTES.filter((e) => !t || !e.desktopOnly),
    h = {
      scene: a,
      smoothX: o,
      smoothY: s,
      viewport: e,
      mobile: t,
    };
  return (
    <div className="backdrop" aria-hidden="true">
      <motion.div
        className="backdrop-reveal"
        initial={{
          scale: 1.22,
          opacity: 0,
        }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
        transition={{
          duration: 2.4,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <motion.div
          className="backdrop-world"
          style={{
            scale: c,
          }}
        >
          <motion.div
            className="light light-violet"
            style={{
              opacity: l,
              x: u,
            }}
          />
          <motion.div
            className="light light-gold"
            style={{
              opacity: d,
            }}
          />
          <motion.div
            className="light light-lift"
            style={{
              opacity: f,
            }}
          />
          <div className="floor" />
          <BackdropGraph scene={a} progress={r} mobile={t} />
          {m.map((e, t) => (
            <FloatingItem
              key={`n${t}`}
              item={e}
              index={t + 2}
              kind="note"
              {...h}
            >
              <Banknote tone={e.tone} />
            </FloatingItem>
          ))}
          {p.map((e, t) => (
            <FloatingItem key={`c${t}`} item={e} index={t} kind="coin" {...h}>
              <Coin />
            </FloatingItem>
          ))}
        </motion.div>
      </motion.div>
      <div className="vignette" />
    </div>
  );
}

const PARTICLE_COUNT = 46;

const REPEL_RADIUS = 130;

function CursorEffects() {
  let e = useFinePointer(),
    t = useReducedMotion();
  return e && !t ? <CursorLayer /> : null;
}

function CursorLayer() {
  let e = useRef(null),
    t = useSpring(-600, {
      stiffness: 70,
      damping: 20,
    }),
    n = useSpring(-600, {
      stiffness: 70,
      damping: 20,
    });
  return (
    useEffect(() => {
      let r = e.current,
        i = r.getContext("2d"),
        a = {
          x: -999,
          y: -999,
        },
        o,
        s,
        c,
        l = () => {
          let e = Math.min(window.devicePixelRatio || 1, 2);
          ((o = window.innerWidth),
            (s = window.innerHeight),
            (r.width = o * e),
            (r.height = s * e),
            i.setTransform(e, 0, 0, e, 0, 0));
        };
      l();
      let u = Array.from(
          {
            length: PARTICLE_COUNT,
          },
          (e, t) => ({
            x: Math.random() * o,
            y: Math.random() * s,
            r: 0.7 + Math.random() * 1.6,
            v: 0.08 + Math.random() * 0.2,
            dx: 0,
            dy: 0,
            color: t % 4 == 0 ? "244,199,106" : "164,119,255",
          }),
        ),
        d = () => {
          i.clearRect(0, 0, o, s);
          for (let e of u) {
            ((e.y -= e.v),
              e.y < -10 && ((e.y = s + 10), (e.x = Math.random() * o)));
            let t = e.x + e.dx - a.x,
              n = e.y + e.dy - a.y,
              r = Math.hypot(t, n),
              c = r < REPEL_RADIUS ? 1 - r / REPEL_RADIUS : 0;
            (c &&
              r > 0 &&
              ((e.dx += (t / r) * c * 1.4), (e.dy += (n / r) * c * 1.4)),
              (e.dx *= 0.95),
              (e.dy *= 0.95));
            for (let [t, n] of [
              [e.r * 4, 0.09],
              [e.r, 0.6],
            ])
              (i.beginPath(),
                i.arc(e.x + e.dx, e.y + e.dy, t, 0, Math.PI * 2),
                (i.fillStyle = `rgba(${e.color},${n + c * 0.25})`),
                i.fill());
          }
          c = requestAnimationFrame(d);
        };
      d();
      let f = (e) => {
          ((a.x = e.clientX),
            (a.y = e.clientY),
            t.set(e.clientX),
            n.set(e.clientY),
            pointerX.set(e.clientX / o - 0.5),
            pointerY.set(e.clientY / s - 0.5));
        },
        p = () => {
          ((a.x = a.y = -999), pointerX.set(0), pointerY.set(0));
        };
      return (
        window.addEventListener("pointermove", f),
        window.addEventListener("resize", l),
        document.documentElement.addEventListener("pointerleave", p),
        () => {
          (cancelAnimationFrame(c),
            window.removeEventListener("pointermove", f),
            window.removeEventListener("resize", l),
            document.documentElement.removeEventListener("pointerleave", p),
            p());
        }
      );
    }, [t, n]),
    (
      <div className="cursor-layer" aria-hidden="true">
        <motion.div
          className="spotlight"
          style={{
            x: t,
            y: n,
          }}
        />
        <canvas ref={e} />
      </div>
    )
  );
}

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Spendly home">
      <img
        src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Ccircle%20cx%3D%2216%22%20cy%3D%2216%22%20r%3D%2215%22%20fill%3D%22%23F4C76A%22%2F%3E%3Cpath%20d%3D%22M9%2021l5-6%204%203%206-8%22%20fill%3D%22none%22%20stroke%3D%22%23160D29%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E"
        alt=""
        width="30"
        height="30"
      />
      Spendly
    </a>
  );
}

function MagneticButton({
  href: e,
  variant: t = "primary",
  className: n = "",
  children: r,
  ...i
}) {
  let a = useRef(null),
    o = useFinePointer(),
    s = useReducedMotion(),
    c = useSpring(0, {
      stiffness: 180,
      damping: 16,
    }),
    l = useSpring(0, {
      stiffness: 180,
      damping: 16,
    });
  return (
    useEffect(() => {
      if (!o || s) return;
      let e = (e) => {
        let t = a.current.getBoundingClientRect(),
          n = e.clientX - (t.left + t.width / 2 - c.get()),
          r = e.clientY - (t.top + t.height / 2 - l.get()),
          i = Math.abs(n) < t.width / 2 + 40 && Math.abs(r) < t.height / 2 + 40;
        (c.set(i ? n * 0.12 : 0), l.set(i ? r * 0.2 : 0));
      };
      return (
        window.addEventListener("pointermove", e),
        () => window.removeEventListener("pointermove", e)
      );
    }, [o, s, c, l]),
    (
      <motion.a
        ref={a}
        href={e}
        className={`btn btn-${t} ${n}`}
        style={{
          x: c,
          y: l,
        }}
        whileTap={{
          scale: 0.97,
        }}
        {...i}
      >
        {r}
      </motion.a>
    )
  );
}

const NAV_LINKS = [
  ["Home", "home"],
  ["Features", "features"],
  ["About", "about"],
  ["Benefits", "benefits"],
];

function Navbar() {
  let [e, t] = useState(false),
    [n, r] = useState(false),
    [i, a] = useState("home"),
    { scrollY: o } = useScroll();
  (useMotionValueEvent(o, "change", (e) => t(e > 24)),
    useEffect(() => {
      let e = new IntersectionObserver(
        (e) => e.forEach((e) => e.isIntersecting && a(e.target.id)),
        {
          rootMargin: "-45% 0px -50% 0px",
        },
      );
      return (
        document
          .querySelectorAll("main section[id]")
          .forEach((t) => e.observe(t)),
        () => e.disconnect()
      );
    }, []),
    useEffect(() => {
      if (!n) return;
      let e = (e) => e.key === "Escape" && r(false);
      return (
        window.addEventListener("keydown", e),
        () => window.removeEventListener("keydown", e)
      );
    }, [n]));
  let s = NAV_LINKS.map(([e, t]) => (
    <li key={t}>
      <a
        href={`#${t}`}
        aria-current={i === t ? "location" : void 0}
        onClick={() => r(false)}
      >
        {e}
      </a>
    </li>
  ));
  return (
    <header className={`nav ${e || n ? "nav-solid" : ""}`}>
      <nav className="wrap nav-row" aria-label="Main">
        <Logo />
        <ul className="nav-links">{s}</ul>
        <MagneticButton href="#about" className="btn-small nav-cta">
          Get Started
        </MagneticButton>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={n}
          aria-controls="mobile-menu"
          aria-label={n ? "Close menu" : "Open menu"}
          onClick={() => r((e) => !e)}
        >
          {n ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {n && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{
              opacity: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -10,
            }}
          >
            <ul>{s}</ul>
            <a
              className="btn btn-primary"
              href="#about"
              onClick={() => r(false)}
            >
              Get Started
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

const EASE = [0.16, 1, 0.3, 1];

function Reveal({ as: e = "div", delay: t = 0, children: n, ...r }) {
  let Component = motion[e];
  return (
    <Component
      initial={{
        opacity: 0,
        y: 28,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.25,
      }}
      transition={{
        duration: 0.8,
        delay: t,
        ease: EASE,
      }}
      {...r}
    >
      {n}
    </Component>
  );
}

function AnimatedHeading({
  as: Component = "h2",
  text: t,
  accent: n = [],
  delay: r = 0,
  ...i
}) {
  return (
    <Component aria-label={t} {...i}>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="shown"
        viewport={{
          once: true,
          amount: 0.4,
        }}
        transition={{
          staggerChildren: 0.07,
          delayChildren: r,
        }}
      >
        {t.split(" ").map((e, t) => (
          <span key={t}>
            <span className="word-mask">
              <motion.span
                className={n.includes(e) ? "word accent" : "word"}
                variants={{
                  hidden: {
                    y: "110%",
                    opacity: 0,
                  },
                  shown: {
                    y: 0,
                    opacity: 1,
                  },
                }}
                transition={{
                  duration: 0.9,
                  ease: EASE,
                }}
              >
                {e}
              </motion.span>
            </span>{" "}
          </span>
        ))}
      </motion.span>
    </Component>
  );
}

const fadeUp = (e) => ({
  initial: {
    opacity: 0,
    y: 22,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
  transition: {
    duration: 0.9,
    delay: e,
    ease: [0.16, 1, 0.3, 1],
  },
});

function Hero() {
  let { scrollY: e } = useScroll(),
    t = useTransform(e, [0, 600], [0, -70]),
    n = useTransform(e, [200, 650], [1, 0]);
  return (
    <section id="home" className="hero">
      <motion.div
        className="wrap"
        style={{
          y: t,
          opacity: n,
        }}
      >
        <div className="hero-copy">
          <motion.p className="kicker" {...fadeUp(0.9)}>
            Personal expense tracking
          </motion.p>
          <AnimatedHeading
            as="h1"
            text="Take control of your money."
            accent={["money."]}
            delay={1.1}
          />
          <motion.p className="lead" {...fadeUp(1.6)}>
            Track expenses, understand your spending habits, and manage your
            finances smarter with Spendly.
          </motion.p>
          <motion.div className="actions" {...fadeUp(1.9)}>
            <MagneticButton href="#about">
              {"Get Started "}
              <ArrowRight size={18} aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="#features" variant="ghost">
              Explore Features
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

const CHECKLIST = [
  "Track your income",
  "Record daily expenses",
  "Organize transactions",
  "Understand spending patterns",
  "Monitor your financial activity",
];

const SAMPLE_TRANSACTIONS = [
  {
    label: "Salary",
    amount: "+₹52,000",
    income: true,
    cls: "chip-a",
  },
  {
    label: "Groceries",
    amount: "−₹1,840",
    cls: "chip-b",
  },
  {
    label: "Electricity",
    amount: "−₹1,210",
    cls: "chip-c",
  },
];

const LEDGER_PATH =
  "M0 170 C40 160 60 120 100 128 S160 160 200 120 S270 60 310 86 S380 90 420 52 S480 40 520 20";

function About() {
  let e = useRef(null),
    t = useReducedMotion(),
    { scrollYProgress: n } = useScroll({
      target: e,
      offset: ["start 0.9", "center 0.5"],
    }),
    r = useSpring(n, {
      stiffness: 80,
      damping: 24,
    }),
    i = useTransform(r, [0.5, 1], [0, 1]);
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap split">
        <div>
          <AnimatedHeading
            id="about-title"
            text="Everything about your money, in one place."
          />
          <Reveal as="p" className="lead" delay={0.1}>
            Spendly brings what you earn and what you spend into a single, clear
            view.
          </Reveal>
          <ul className="checks">
            {CHECKLIST.map((e, t) => (
              <Reveal key={e} as="li" delay={t * 0.07}>
                <Check size={18} aria-hidden="true" /> {e}
              </Reveal>
            ))}
          </ul>
        </div>
        <figure ref={e} className="ledger">
          <figcaption>
            <span>Monthly activity</span>
            <small>Sample data</small>
          </figcaption>
          <svg
            viewBox="-6 0 532 200"
            role="img"
            aria-label="Sample line graph of activity rising across a month"
          >
            <path
              d="M0 50H520M0 100H520M0 150H520"
              stroke="#a477ff"
              strokeOpacity=".15"
            />
            <motion.path
              d={`${LEDGER_PATH} V200 H0 Z`}
              fill="#a477ff"
              fillOpacity=".12"
              style={{
                opacity: t ? 1 : i,
              }}
            />
            <motion.path
              d={LEDGER_PATH}
              fill="none"
              stroke="#f4c76a"
              strokeWidth="3.5"
              strokeLinecap="round"
              style={{
                pathLength: t ? 1 : r,
              }}
            />
          </svg>
          {SAMPLE_TRANSACTIONS.map((e, t) => (
            <Reveal
              key={e.label}
              className={`chip ${e.cls}`}
              delay={0.3 + t * 0.18}
            >
              <span className={e.income ? "chip-icon in" : "chip-icon"}>
                {e.income ? (
                  <ArrowDownLeft size={16} aria-hidden="true" />
                ) : (
                  <ArrowUpRight size={16} aria-hidden="true" />
                )}
              </span>
              <span>{e.label}</span>
              <strong>{e.amount}</strong>
            </Reveal>
          ))}
        </figure>
      </div>
    </section>
  );
}

const growBar = (e) => ({
  initial: {
    scaleY: 0,
  },
  whileInView: {
    scaleY: 1,
  },
  viewport: {
    once: true,
  },
  transition: {
    duration: 0.8,
    delay: e,
    ease: "easeOut",
  },
});

const drawLine = (e = 0) => ({
  initial: {
    pathLength: 0,
  },
  whileInView: {
    pathLength: 1,
  },
  viewport: {
    once: true,
  },
  transition: {
    duration: 1.4,
    delay: e,
    ease: "easeInOut",
  },
});

function Bars({ values: e, color: t }) {
  return (
    <div className="viz bars">
      {e.map((e, n) => (
        <motion.span
          key={n}
          style={{
            height: `${e}%`,
            background: t,
            originY: 1,
          }}
          {...growBar(n * 0.06)}
        />
      ))}
    </div>
  );
}

function Rows() {
  return (
    <ul className="viz rows">
      {[
        ["Rent", "12,000"],
        ["Metro card", "600"],
        ["Dinner", "850"],
      ].map(([e, t], n) => (
        <Reveal key={e} as="li" delay={n * 0.12}>
          <span>{e}</span>
          <span>₹{t}</span>
        </Reveal>
      ))}
    </ul>
  );
}

const CATEGORIES = [
  ["Home", 45, "#a477ff"],
  ["Food", 25, "#f4c76a"],
  ["Travel", 18, "#7045c5"],
  ["Other", 12, "#d8c8ff"],
];

function Donut() {
  return (
    <div className="viz donut">
      <svg viewBox="0 0 42 42" aria-hidden="true">
        {CATEGORIES.map(([e, t, n], r) => {
          let i = CATEGORIES.slice(0, r).reduce((e, t) => e + t[1], 0);
          return (
            <g key={e} transform={`rotate(${i * 3.6 - 90} 21 21)`}>
              <motion.circle
                cx="21"
                cy="21"
                r="16"
                fill="none"
                stroke={n}
                strokeWidth="6"
                initial={{
                  pathLength: 0,
                }}
                whileInView={{
                  pathLength: t / 100 - 0.012,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.9,
                  delay: r * 0.15,
                }}
              />
            </g>
          );
        })}
      </svg>
      <ul>
        {CATEGORIES.map(([e, t, n]) => (
          <li key={e}>
            <i
              style={{
                background: n,
              }}
            />
            {e} {t}%
          </li>
        ))}
      </ul>
    </div>
  );
}

function Trend() {
  return (
    <svg
      className="viz trend"
      viewBox="0 0 400 90"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M2 70 C50 60 70 30 120 44 S200 80 250 50 S340 40 398 10"
        fill="none"
        stroke="#f4c76a"
        strokeWidth="3"
        {...drawLine()}
      />
      <motion.path
        d="M2 82 C60 80 90 62 140 68 S240 50 290 66 S360 56 398 44"
        fill="none"
        stroke="#a477ff"
        strokeWidth="2.5"
        {...drawLine(0.2)}
      />
    </svg>
  );
}

const FEATURES = [
  {
    title: "Income Tracking",
    text: "Log salary, freelance work and other income so you know what came in.",
    Icon: Wallet,
    viz: (
      <Bars
        values={[48, 55, 52, 68, 64, 82]}
        color="linear-gradient(#f4c76a,#a8722a)"
      />
    ),
  },
  {
    title: "Expense Tracking",
    text: "Record daily spending in a few seconds, with amount, date and note.",
    Icon: ReceiptText,
    viz: (
      <Bars
        values={[70, 40, 88, 52, 64, 34, 58]}
        color="linear-gradient(#a477ff,#4b2b8f)"
      />
    ),
  },
  {
    title: "Transaction Management",
    text: "Keep every entry in one list that you can review, edit and organize.",
    Icon: ListChecks,
    viz: <Rows />,
  },
  {
    title: "Spending Categories",
    text: "Group expenses into categories and see which take the largest share.",
    Icon: Shapes,
    viz: <Donut />,
    wide: true,
  },
  {
    title: "Financial Analytics",
    text: "Compare income with expenses over time and spot changes in your patterns.",
    Icon: ChartNoAxesCombined,
    viz: <Trend />,
    wide: true,
  },
];

function Features() {
  return (
    <section id="features" className="section" aria-labelledby="features-title">
      <div className="wrap">
        <div className="section-head">
          <AnimatedHeading
            id="features-title"
            text="Simple tools for a clearer picture."
          />
          <Reveal as="p" className="lead">
            Five essentials that work together.
          </Reveal>
        </div>
        <div className="cards">
          {FEATURES.map(
            ({ title: e, text: t, Icon: Component, viz: r, wide: i }, a) => (
              <Reveal
                key={e}
                className={i ? "card-slot wide" : "card-slot"}
                delay={(a % 3) * 0.1}
              >
                <motion.article
                  className="card"
                  whileHover={{
                    y: -8,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 20,
                  }}
                >
                  <span className="card-icon">
                    <Component size={22} aria-hidden="true" />
                  </span>
                  <h3>{e}</h3>
                  <p>{t}</p>
                  {r}
                </motion.article>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

const BENEFITS = [
  [Eye, "Know where your money goes", "See each expense by date and category."],
  [
    ScanSearch,
    "Identify unnecessary spending",
    "Notice repeat costs you may want to cut.",
  ],
  [
    PiggyBank,
    "Monitor your savings",
    "Compare what you earn with what you spend.",
  ],
  [
    Repeat,
    "Build better financial habits",
    "Regular tracking helps you stay aware.",
  ],
  [
    TrendingUp,
    "Understand your financial patterns",
    "Look back over months to see trends.",
  ],
];

function Benefits() {
  return (
    <section id="benefits" className="section" aria-labelledby="benefits-title">
      <div className="wrap">
        <div className="benefits-col">
          <AnimatedHeading
            id="benefits-title"
            text="Make better financial decisions."
          />
          <ul className="benefits">
            {BENEFITS.map(([Component, t, n], r) => (
              <Reveal key={t} as="li" delay={r * 0.08}>
                <span className="card-icon">
                  <Component size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3>{t}</h3>
                  <p>{n}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section id="cta" className="section cta" aria-labelledby="cta-title">
      <div className="wrap">
        <AnimatedHeading
          id="cta-title"
          text="Your financial journey starts here."
          accent={["here."]}
        />
        <Reveal as="p" className="lead" delay={0.2}>
          Take the first step towards smarter money management with Spendly.
        </Reveal>
        <Reveal delay={0.3}>
          <MagneticButton href="#about">
            {"Get Started "}
            <ArrowRight size={18} aria-hidden="true" />
          </MagneticButton>
        </Reveal>
      </div>
    </section>
  );
}

const YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <Logo />
          <p>Personal expense tracking and money management.</p>
        </div>
        <nav aria-label="Footer">
          <ul>
            {NAV_LINKS.map(([e, t]) => (
              <li key={t}>
                <a href={`#${t}`}>{e}</a>
              </li>
            ))}
          </ul>
        </nav>
        <small>
          {"© "}
          {YEAR}
          {" Spendly"}
        </small>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Backdrop />
      <CursorEffects />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Features />
        <Benefits />
        <CallToAction />
      </main>
      <Footer />
    </MotionConfig>
  );
}
