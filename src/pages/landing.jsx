import { useState, useEffect, useRef, useCallback } from 'react';
import {
  AnimatePresence,
  motion,
  animate,
  useInView,
  useScroll,
  useMotionValueEvent,
} from 'motion/react';
import {
  Wallet, Menu, X, ArrowRight, Sparkles, TrendingUp, PieChart, Coins,
  ShieldCheck, Receipt, Banknote, Target, PiggyBank,
} from 'lucide-react';

/* =====================================================================
   Spendly — single-file animated landing page
   React + Motion (motion/react) + Lucide. Styles are embedded at the bottom.
   ===================================================================== */

/* ---------- content.js ---------- */
const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#about' },
];

const STATS = [
  { value: 120, suffix: 'K+', label: 'Active users' },
  { value: 38, suffix: '%', label: 'Avg. savings growth' },
  { value: 4.9, suffix: '/5', decimals: 1, label: 'Average rating' },
  { value: 2.4, prefix: '$', suffix: 'B', decimals: 1, label: 'Spending tracked' },
];

const FEATURES = [
  {
    id: 'expenses',
    icon: 'receipt',
    title: 'Expense tracking',
    text: 'Log spending in seconds and let smart categories keep every purchase tidy, searchable and clear.',
  },
  {
    id: 'income',
    icon: 'banknote',
    title: 'Income management',
    text: 'Bring salary, freelance work and side income into one view so you always know what is coming in.',
  },
  {
    id: 'budgets',
    icon: 'target',
    title: 'Smart budgeting',
    text: 'Set monthly limits per category and get gentle nudges before you overspend, not after.',
  },
  {
    id: 'analytics',
    icon: 'trending',
    title: 'Insightful analytics',
    text: 'Beautiful trends and breakdowns reveal where your money goes and where you can save more.',
  },
];

const ABOUT_STEPS = [
  {
    title: 'Add what you earn and spend',
    text: 'Quick entry keeps your records accurate without turning finance into a chore.',
  },
  {
    title: 'See the full picture',
    text: 'Categories, budgets and trends come together on one calm, readable overview.',
  },
  {
    title: 'Make confident decisions',
    text: 'Clear insights show you what to adjust so your savings goals stay on track.',
  },
];

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#about' },
];

/* ---------- Logo.jsx ---------- */
function Logo({ href = '#home', light = false }) {
  return (
    <a href={href} className={`logo ${light ? 'logo--light' : ''}`} aria-label="Spendly home">
      <span className="logo__mark">
        <Wallet size={18} strokeWidth={2.2} />
      </span>
      <span className="logo__text">Spendly</span>
    </a>
  );
}

/* ---------- Button.jsx ---------- */
/**
 * Reusable button / link with a consistent hover + tap interaction.
 * Renders an <a> when `href` is provided, otherwise a <button>.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  href,
  onClick,
  className = '',
  ...rest
}) {
  const Component = href ? motion.a : motion.button;
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();

  return (
    <Component
      className={classes}
      href={href}
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
      {...(!href ? { type: 'button' } : {})}
      {...rest}
    >
      <span className="btn__label">{children}</span>
      {icon && <span className="btn__icon">{icon}</span>}
    </Component>
  );
}

/* ---------- Reveal.jsx ---------- */
/**
 * Scroll-triggered reveal wrapper. Fades and lifts its children into view once.
 */
function Reveal({
  children,
  delay = 0,
  y = 28,
  as = 'div',
  className = '',
  ...rest
}) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Component>
  );
}

/* ---------- SectionHeading.jsx ---------- */
function SectionHeading({ eyebrow, title, text, align = 'center' }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <Reveal>
        <span className="section-heading__eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="section-heading__title">{title}</h2>
      </Reveal>
      {text && (
        <Reveal delay={0.16}>
          <p className="section-heading__text">{text}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------- AnimatedBackground.jsx ---------- */
/**
 * Fixed, slowly drifting gradient backdrop shared by the whole page.
 * Pure CSS animation keeps it cheap (transform-only) and non-distracting.
 */
function AnimatedBackground() {
  return (
    <div className="bg" aria-hidden="true">
      <span className="bg__blob bg__blob--one" />
      <span className="bg__blob bg__blob--two" />
      <span className="bg__blob bg__blob--three" />
      <span className="bg__grain" />
    </div>
  );
}

/* ---------- AnimatedNumber.jsx ---------- */
/**
 * Counts up from 0 to `value` the first time it scrolls into view.
 */
function AnimatedNumber({ value, decimals = 0, prefix = '', suffix = '', duration = 1.8 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ---------- Navbar.jsx ---------- */
function Navbar({ onGetStarted }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 24));

  const handleGetStarted = () => {
    setOpen(false);
    onGetStarted?.();
  };

  return (
    <motion.header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="navbar__bar container">
        <Logo />

        <nav className="navbar__links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <Button onClick={handleGetStarted} className="navbar__cta">
            Get Started
          </Button>
          <button
            type="button"
            className="navbar__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="navbar__drawer container"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -12, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="navbar__drawer-link"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button onClick={handleGetStarted} icon={<ArrowRight size={18} />}>
              Get Started
            </Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* ---------- HeroIllustration.jsx ---------- */
/**
 * Stylized 3D-look illustration: a hand holding a calculator.
 * Built as inline SVG with layered gradients, highlights and soft shadows
 * so it stays crisp at any size with no external assets.
 */
const KEYS = [
  // [col, row, label]
  ['7', 0, 0], ['8', 1, 0], ['9', 2, 0], ['÷', 3, 0],
  ['4', 0, 1], ['5', 1, 1], ['6', 2, 1], ['×', 3, 1],
  ['1', 0, 2], ['2', 1, 2], ['3', 2, 2], ['−', 3, 2],
  ['0', 0, 3], ['.', 1, 3], ['+', 2, 3], ['=', 3, 3],
];

function HeroIllustration() {
  return (
    <motion.div
      className="hero-illustration"
      initial={{ opacity: 0, scale: 0.55, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.3, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Gentle, endless float starts after the zoom-in lands */}
      <motion.div
        className="hero-illustration__float"
        animate={{ y: [0, -14, 0], rotate: [0, 1.2, 0] }}
        transition={{ duration: 6, delay: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg
          viewBox="0 0 480 540"
          role="img"
          aria-label="Illustration of a hand holding a calculator"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="calcBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#A78BFA" />
              <stop offset="0.55" stopColor="#7C3AED" />
              <stop offset="1" stopColor="#4C1D95" />
            </linearGradient>
            <linearGradient id="calcEdge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5B21B6" />
              <stop offset="1" stopColor="#2D1B55" />
            </linearGradient>
            <linearGradient id="screen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFFBF3" />
              <stop offset="1" stopColor="#E9DFFF" />
            </linearGradient>
            <linearGradient id="key" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F5F0FF" />
              <stop offset="1" stopColor="#CDBBFF" />
            </linearGradient>
            <linearGradient id="keyAccent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FCD9A8" />
              <stop offset="1" stopColor="#F4A261" />
            </linearGradient>
            <linearGradient id="keyOp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#C4B0FF" />
              <stop offset="1" stopColor="#9B7BF5" />
            </linearGradient>
            <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FBD9C6" />
              <stop offset="1" stopColor="#E8A98F" />
            </linearGradient>
            <linearGradient id="skinShade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#E8A98F" />
              <stop offset="1" stopColor="#D88F78" />
            </linearGradient>
            <linearGradient id="cuff" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3B2570" />
              <stop offset="1" stopColor="#1E1038" />
            </linearGradient>
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#C4B0FF" stopOpacity="0.75" />
              <stop offset="1" stopColor="#C4B0FF" stopOpacity="0" />
            </radialGradient>
            <filter id="softShadow" x="-30%" y="-30%" width="160%" height="170%">
              <feDropShadow dx="0" dy="22" stdDeviation="18" floodColor="#2D1B55" floodOpacity="0.35" />
            </filter>
            <filter id="smallShadow" x="-30%" y="-30%" width="160%" height="170%">
              <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#2D1B55" floodOpacity="0.28" />
            </filter>
          </defs>

          {/* Ambient glow + ground shadow */}
          <circle cx="240" cy="270" r="230" fill="url(#glow)" />
          <ellipse cx="240" cy="520" rx="150" ry="14" fill="#2D1B55" opacity="0.14" />

          {/* Palm (sits behind the calculator) */}
          <path
            d="M118 330 C108 392 128 450 168 470 L322 470 C362 450 382 392 372 330 Z"
            fill="url(#skinShade)"
          />

          {/* Calculator */}
          <g transform="rotate(-7 240 250)" filter="url(#softShadow)">
            {/* thickness / 3D side */}
            <rect x="144" y="104" width="204" height="276" rx="36" fill="url(#calcEdge)" />
            <rect x="140" y="92" width="204" height="276" rx="36" fill="url(#calcBody)" />
            {/* top highlight */}
            <path
              d="M170 94 H314 A30 30 0 0 1 342 120 V132 C290 118 220 118 142 134 V122 A30 30 0 0 1 170 94Z"
              fill="#fff"
              opacity="0.16"
            />
            {/* screen */}
            <rect x="162" y="114" width="160" height="68" rx="16" fill="url(#screen)" />
            <rect x="162" y="114" width="160" height="68" rx="16" fill="none" stroke="#fff" strokeOpacity="0.6" />
            <text x="170" y="136" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" fill="#8479A3">
              SAVED THIS MONTH
            </text>
            <text
              x="312"
              y="170"
              textAnchor="end"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="30"
              fontWeight="800"
              fill="#2D1B55"
            >
              $1,248.50
            </text>

            {/* keys */}
            {KEYS.map(([label, col, row]) => {
              const isOp = col === 3 && row < 3;
              const isEq = label === '=';
              const fill = isEq ? 'url(#keyAccent)' : isOp || label === '+' ? 'url(#keyOp)' : 'url(#key)';
              const x = 162 + col * 41;
              const y = 200 + row * 40;
              return (
                <g key={`${col}-${row}`} filter="url(#smallShadow)">
                  <rect x={x} y={y} width="36" height="33" rx="11" fill={fill} />
                  <rect x={x + 3} y={y + 2} width="30" height="9" rx="4.5" fill="#fff" opacity="0.35" />
                  <text
                    x={x + 18}
                    y={y + 22}
                    textAnchor="middle"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontSize="15"
                    fontWeight="700"
                    fill={isEq ? '#7A3E08' : '#4C1D95'}
                  >
                    {label}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Fingers wrapping the right edge */}
          <g filter="url(#smallShadow)">
            <rect x="312" y="206" width="78" height="40" rx="20" fill="url(#skin)" transform="rotate(-6 351 226)" />
            <rect x="316" y="250" width="82" height="40" rx="20" fill="url(#skin)" transform="rotate(-4 357 270)" />
            <rect x="318" y="294" width="80" height="40" rx="20" fill="url(#skin)" transform="rotate(-2 358 314)" />
            <rect x="316" y="338" width="68" height="36" rx="18" fill="url(#skin)" />
            {/* knuckle highlights */}
            <ellipse cx="368" cy="218" rx="14" ry="5" fill="#fff" opacity="0.35" transform="rotate(-6 368 218)" />
            <ellipse cx="376" cy="262" rx="14" ry="5" fill="#fff" opacity="0.35" transform="rotate(-4 376 262)" />
            <ellipse cx="376" cy="306" rx="14" ry="5" fill="#fff" opacity="0.35" />
          </g>

          {/* Thumb on the left front */}
          <g filter="url(#smallShadow)">
            <rect x="112" y="300" width="104" height="46" rx="23" fill="url(#skin)" transform="rotate(-24 164 323)" />
            <ellipse cx="150" cy="316" rx="20" ry="5.5" fill="#fff" opacity="0.38" transform="rotate(-24 150 316)" />
          </g>

          {/* Front of palm / heel of hand */}
          <path
            d="M150 372 C140 410 160 452 188 470 L296 470 C330 452 346 412 336 372 C300 396 190 396 150 372Z"
            fill="url(#skin)"
          />

          {/* Sleeve cuff */}
          <g filter="url(#smallShadow)">
            <rect x="150" y="458" width="190" height="68" rx="20" fill="url(#cuff)" />
            <rect x="150" y="458" width="190" height="12" rx="6" fill="#CDBBFF" opacity="0.9" />
          </g>
        </svg>
      </motion.div>
    </motion.div>
  );
}

/* ---------- FloatingElements.jsx ---------- */
/**
 * A handful of floating financial chips placed around the hero illustration.
 * Each drifts on its own cycle; entrance is delayed until the hero zoom-in lands.
 */
const ITEMS = [
  {
    id: 'saved',
    className: 'floating--saved',
    delay: 1.1,
    drift: 10,
    duration: 5.5,
    content: (
      <>
        <span className="floating__icon floating__icon--green">
          <TrendingUp size={16} />
        </span>
        <span>
          <strong>+$420</strong>
          <small>Saved this week</small>
        </span>
      </>
    ),
  },
  {
    id: 'budget',
    className: 'floating--budget',
    delay: 1.3,
    drift: 12,
    duration: 6.5,
    content: (
      <>
        <span className="floating__icon floating__icon--violet">
          <PieChart size={16} />
        </span>
        <span>
          <strong>Budget 72%</strong>
          <small>On track</small>
        </span>
      </>
    ),
  },
  {
    id: 'coin',
    className: 'floating--coin',
    delay: 1.5,
    drift: 14,
    duration: 4.8,
    content: <Coins size={26} />,
  },
  {
    id: 'secure',
    className: 'floating--secure',
    delay: 1.7,
    drift: 9,
    duration: 7,
    content: (
      <>
        <span className="floating__icon floating__icon--violet">
          <ShieldCheck size={16} />
        </span>
        <span>
          <strong>Private</strong>
          <small>by design</small>
        </span>
      </>
    ),
  },
];

function FloatingElements() {
  return (
    <div className="floating-layer" aria-hidden="true">
      {ITEMS.map((item) => (
        <motion.div
          key={item.id}
          className={`floating ${item.className}`}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: item.delay, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="floating__inner"
            animate={{ y: [0, -item.drift, 0] }}
            transition={{
              duration: item.duration,
              delay: item.delay + 0.7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {item.content}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- Hero.jsx ---------- */
const HEADLINE = [
  { text: 'Take', gradient: false },
  { text: 'Control', gradient: false },
  { text: 'of', gradient: false },
  { text: 'Your', gradient: false },
  { text: 'Money.', gradient: false },
  { text: 'Effortlessly.', gradient: true },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
};

const word = {
  hidden: { opacity: 0, y: '110%', rotate: 4 },
  show: {
    opacity: 1,
    y: '0%',
    rotate: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

function Hero({ onGetStarted }) {
  return (
    <section id="home" className="hero section">
      <div className="hero__inner container">
        <div className="hero__copy">
          <motion.span className="hero__badge" {...fadeUp(0.1)}>
            <Sparkles size={14} />
            Personal finance, simplified
          </motion.span>

          {/* Staggered, masked word reveal */}
          <motion.h1
            className="hero__title"
            variants={container}
            initial="hidden"
            animate="show"
            aria-label="Take Control of Your Money. Effortlessly."
          >
            {HEADLINE.map((w) => (
              <span className="hero__word-mask" key={w.text} aria-hidden="true">
                <motion.span
                  className={`hero__word ${w.gradient ? 'gradient-text' : ''}`}
                  variants={word}
                >
                  {w.text}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p className="hero__text" {...fadeUp(0.95)}>
            Spendly brings your spending, income and budgets into one calm, beautiful space — so you
            always know where your money goes and how to make it go further.
          </motion.p>

          <motion.div className="hero__actions" {...fadeUp(1.1)}>
            <Button size="lg" onClick={onGetStarted} icon={<ArrowRight size={18} />}>
              Get Started
            </Button>
            <Button size="lg" variant="ghost" href="#features">
              Explore Features
            </Button>
          </motion.div>
        </div>

        <div className="hero__visual">
          <div className="hero__halo" aria-hidden="true" />
          <HeroIllustration />
          <FloatingElements />
        </div>
      </div>
    </section>
  );
}

/* ---------- Stats.jsx ---------- */
function Stats() {
  return (
    <section className="stats" aria-label="Spendly in numbers">
      <div className="container">
        <Reveal className="stats__panel">
          {STATS.map((stat) => (
            <div className="stats__item" key={stat.label}>
              <strong className="stats__value">
                <AnimatedNumber
                  value={stat.value}
                  decimals={stat.decimals}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </strong>
              <span className="stats__label">{stat.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FeatureVisuals.jsx ---------- */
/**
 * Tiny animated mini-UIs shown inside each feature card.
 * All animate once, when the card scrolls into view.
 */
const view = { once: true, margin: '-60px' };
const ease = [0.22, 1, 0.36, 1];

function ExpenseVisual() {
  const rows = [
    { name: 'Groceries', amount: '-$84.20', dot: '#8b5cf6' },
    { name: 'Coffee', amount: '-$6.50', dot: '#f4a261' },
    { name: 'Transit', amount: '-$12.00', dot: '#a78bfa' },
  ];
  return (
    <div className="fv fv-expense">
      {rows.map((row, i) => (
        <motion.div
          key={row.name}
          className="fv-expense__row"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={view}
          transition={{ duration: 0.5, delay: 0.25 + i * 0.12, ease }}
        >
          <span className="fv-expense__dot" style={{ background: row.dot }} />
          <span className="fv-expense__name">{row.name}</span>
          <span className="fv-expense__amount">{row.amount}</span>
        </motion.div>
      ))}
    </div>
  );
}

function IncomeVisual() {
  const bars = [38, 52, 44, 68, 60, 84];
  return (
    <div className="fv fv-income" aria-hidden="true">
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className={`fv-income__bar ${i === bars.length - 1 ? 'is-active' : ''}`}
          style={{ height: `${h}%`, originY: 1 }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={view}
          transition={{ duration: 0.7, delay: 0.25 + i * 0.08, ease }}
        />
      ))}
    </div>
  );
}

function BudgetVisual() {
  const items = [
    { label: 'Dining', pct: 72 },
    { label: 'Travel', pct: 38 },
    { label: 'Shopping', pct: 55 },
  ];
  return (
    <div className="fv fv-budget">
      {items.map((item, i) => (
        <div className="fv-budget__item" key={item.label}>
          <div className="fv-budget__meta">
            <span>{item.label}</span>
            <span>{item.pct}%</span>
          </div>
          <div className="fv-budget__track">
            <motion.span
              className="fv-budget__fill"
              initial={{ width: 0 }}
              whileInView={{ width: `${item.pct}%` }}
              viewport={view}
              transition={{ duration: 1, delay: 0.3 + i * 0.12, ease }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function AnalyticsVisual() {
  const line = 'M4 62 C 24 58, 34 36, 56 40 S 92 66, 116 38 S 150 14, 176 20';
  return (
    <div className="fv fv-analytics" aria-hidden="true">
      <svg viewBox="0 0 180 80" preserveAspectRatio="none">
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.28" />
            <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={`${line} L176 80 L4 80 Z`}
          fill="url(#areaFill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={view}
          transition={{ duration: 0.9, delay: 0.9 }}
        />
        <motion.path
          d={line}
          fill="none"
          stroke="#7c3aed"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={view}
          transition={{ duration: 1.4, delay: 0.25, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
}

/* ---------- FeatureCard.jsx ---------- */
const ICONS = {
  receipt: Receipt,
  banknote: Banknote,
  target: Target,
  trending: TrendingUp,
};

const VISUALS = {
  expenses: ExpenseVisual,
  income: IncomeVisual,
  budgets: BudgetVisual,
  analytics: AnalyticsVisual,
};

function FeatureCard({ feature, index }) {
  const Icon = ICONS[feature.icon];
  const Visual = VISUALS[feature.id];

  return (
    <motion.article
      className="feature-card"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
    >
      <div className="feature-card__visual">
        <Visual />
      </div>
      <div className="feature-card__body">
        <span className="feature-card__icon">
          <Icon size={20} strokeWidth={2.1} />
        </span>
        <h3 className="feature-card__title">{feature.title}</h3>
        <p className="feature-card__text">{feature.text}</p>
      </div>
    </motion.article>
  );
}

/* ---------- Features.jsx ---------- */
function Features() {
  return (
    <section id="features" className="features section">
      <div className="container">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to master your money"
          text="Four thoughtful tools, one seamless experience. Spendly keeps the essentials close and the noise out."
        />

        <div className="features__grid">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- About.jsx ---------- */
const RING_RADIUS = 52;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;
const GOAL_PROGRESS = 0.74;

function About() {
  return (
    <section id="about" className="about section">
      <div className="about__inner container">
        <div className="about__copy">
          <SectionHeading
            align="left"
            eyebrow="About Spendly"
            title="Personal finance, without the overwhelm"
            text="Most money tools feel like spreadsheets in disguise. Spendly is built around a simple idea: managing your money should feel clear, calm and a little bit delightful."
          />

          <ol className="about__steps">
            {ABOUT_STEPS.map((step, i) => (
              <Reveal as="li" key={step.title} delay={0.1 + i * 0.1} className="about__step">
                <span className="about__step-number">{i + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="about__visual" delay={0.15}>
          <div className="goal-card">
            <div className="goal-card__head">
              <span className="goal-card__icon">
                <PiggyBank size={20} />
              </span>
              <div>
                <strong>Vacation fund</strong>
                <small>Goal: $3,000</small>
              </div>
            </div>

            <div className="goal-card__ring">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <linearGradient id="ringGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#a78bfa" />
                    <stop offset="1" stopColor="#6d28d9" />
                  </linearGradient>
                </defs>
                <circle cx="60" cy="60" r={RING_RADIUS} className="goal-card__ring-track" />
                <motion.circle
                  cx="60"
                  cy="60"
                  r={RING_RADIUS}
                  className="goal-card__ring-fill"
                  strokeDasharray={RING_LENGTH}
                  initial={{ strokeDashoffset: RING_LENGTH }}
                  whileInView={{ strokeDashoffset: RING_LENGTH * (1 - GOAL_PROGRESS) }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 1.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <div className="goal-card__ring-label">
                <strong>
                  <AnimatedNumber value={74} suffix="%" />
                </strong>
                <small>reached</small>
              </div>
            </div>

            <p className="goal-card__note">
              You are <strong>$780</strong> away — on pace to finish a month early.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Footer.jsx ---------- */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <Logo light />
          <p>Take control of your money. Effortlessly.</p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          {FOOTER_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="footer__bottom container">
        <small>© {new Date().getFullYear()} Spendly. All rights reserved.</small>
      </div>
    </footer>
  );
}

/* ---------- Landing (page root) ---------- */
export default function Landing({ onGetStarted }) {
  // Single entry point for every "Get Started" button.
  // TODO: route to the authentication section once it exists.
  const handleGetStarted = useCallback(() => {
    if (onGetStarted) onGetStarted();
    else window.location.hash = 'get-started';
  }, [onGetStarted]);

  return (
    <>
      <style>{STYLES}</style>
      <AnimatedBackground />
      <Navbar onGetStarted={handleGetStarted} />
      <main>
        <Hero onGetStarted={handleGetStarted} />
        <Stats />
        <Features />
        <About />
      </main>
      <Footer />
    </>
  );
}

/* ---------- Embedded styles ---------- */
const STYLES = `
:root {
  /* Palette */
  --cream: #fbf7f0;
  --cream-deep: #f4ede1;
  --lavender-50: #f8f5ff;
  --lavender-100: #f1ecff;
  --lavender-200: #e3d9ff;
  --lavender-300: #cdbbff;
  --violet-400: #a78bfa;
  --violet-500: #8b5cf6;
  --violet-600: #7c3aed;
  --violet-700: #6d28d9;
  --purple-800: #2d1b55;
  --purple-900: #1e1038;
  --ink-soft: #5b4d7a;
  --ink-muted: #8479a3;

  /* Type */
  --font-display: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;

  /* Shape + depth */
  --radius-sm: 12px;
  --radius-md: 20px;
  --radius-lg: 28px;
  --shadow-soft: 0 10px 30px -12px rgba(109, 40, 217, 0.22);
  --shadow-lift: 0 24px 60px -20px rgba(76, 29, 149, 0.35);
  --border-soft: 1px solid rgba(139, 92, 246, 0.14);

  /* Layout */
  --container: 1180px;
  --nav-height: 76px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
  color: var(--purple-900);
  background: var(--cream);
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

h1,
h2,
h3,
h4 {
  font-family: var(--font-display);
  margin: 0;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

p {
  margin: 0;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font: inherit;
  cursor: pointer;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

:focus-visible {
  outline: 2px solid var(--violet-500);
  outline-offset: 3px;
  border-radius: 8px;
}

.container {
  width: min(100% - 48px, var(--container));
  margin-inline: auto;
}

.section {
  position: relative;
  padding-block: clamp(72px, 10vw, 130px);
  scroll-margin-top: var(--nav-height);
}

.gradient-text {
  background: linear-gradient(100deg, var(--violet-600), #c084fc 55%, var(--violet-700));
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: textShimmer 8s ease-in-out infinite alternate;
}

@keyframes textShimmer {
  to {
    background-position: 100% center;
  }
}

@media (max-width: 640px) {
  .container {
    width: min(100% - 32px, var(--container));
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.3rem;
  letter-spacing: -0.03em;
  color: var(--purple-900);
}

.logo__mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 11px;
  color: #fff;
  background: linear-gradient(135deg, var(--violet-400), var(--violet-700));
  box-shadow: 0 8px 18px -6px rgba(109, 40, 217, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.35);
}

.logo--light {
  color: var(--cream);
}

.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 0;
  border-radius: 999px;
  font-family: var(--font-display);
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  isolation: isolate;
}

.btn--md {
  padding: 12px 22px;
  font-size: 0.95rem;
}

.btn--lg {
  padding: 16px 30px;
  font-size: 1rem;
}

.btn__icon {
  display: inline-flex;
  transition: transform 0.25s ease;
}

.btn:hover .btn__icon {
  transform: translateX(3px);
}

/* Primary: violet gradient with a soft sheen sweep on hover */
.btn--primary {
  color: #fff;
  background: linear-gradient(135deg, var(--violet-500), var(--violet-700));
  box-shadow: 0 14px 30px -12px rgba(109, 40, 217, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.btn--primary::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.28) 50%, transparent 70%);
  transform: translateX(-120%);
  transition: transform 0.7s ease;
}

.btn--primary:hover::after {
  transform: translateX(120%);
}

/* Ghost: glassy outline */
.btn--ghost {
  color: var(--purple-800);
  background: rgba(255, 255, 255, 0.55);
  border: 1px solid rgba(139, 92, 246, 0.28);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.btn--ghost:hover {
  background: rgba(255, 255, 255, 0.9);
  border-color: var(--violet-500);
}

.section-heading {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 640px;
}

.section-heading--center {
  margin-inline: auto;
  text-align: center;
  align-items: center;
}

.section-heading--left {
  align-items: flex-start;
  text-align: left;
}

.section-heading__eyebrow {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--violet-700);
  background: var(--lavender-100);
  border: var(--border-soft);
}

.section-heading__title {
  font-size: clamp(2rem, 4.4vw, 3.1rem);
  font-weight: 800;
  color: var(--purple-900);
}

.section-heading__text {
  font-size: 1.08rem;
  color: var(--ink-soft);
}

.bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  background: linear-gradient(180deg, var(--cream) 0%, var(--lavender-50) 55%, var(--cream) 100%);
}

.bg__blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.55;
  will-change: transform;
}

.bg__blob--one {
  top: -12%;
  left: -8%;
  width: 52vw;
  height: 52vw;
  max-width: 720px;
  max-height: 720px;
  background: radial-gradient(circle, var(--lavender-300), transparent 68%);
  animation: driftOne 26s ease-in-out infinite alternate;
}

.bg__blob--two {
  top: 8%;
  right: -12%;
  width: 46vw;
  height: 46vw;
  max-width: 640px;
  max-height: 640px;
  background: radial-gradient(circle, rgba(167, 139, 250, 0.8), transparent 68%);
  animation: driftTwo 32s ease-in-out infinite alternate;
}

.bg__blob--three {
  bottom: -18%;
  left: 28%;
  width: 50vw;
  height: 50vw;
  max-width: 700px;
  max-height: 700px;
  background: radial-gradient(circle, rgba(244, 218, 190, 0.9), transparent 68%);
  animation: driftThree 38s ease-in-out infinite alternate;
}

.bg__grain {
  position: absolute;
  inset: 0;
  opacity: 0.35;
  background-image: radial-gradient(rgba(109, 40, 217, 0.07) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: linear-gradient(180deg, #000, transparent 70%);
  -webkit-mask-image: linear-gradient(180deg, #000, transparent 70%);
}

@keyframes driftOne {
  to {
    transform: translate(12vw, 10vh) scale(1.15);
  }
}

@keyframes driftTwo {
  to {
    transform: translate(-14vw, 16vh) scale(0.9);
  }
}

@keyframes driftThree {
  to {
    transform: translate(-10vw, -12vh) scale(1.2);
  }
}

.navbar {
  position: fixed;
  top: 12px;
  left: 0;
  right: 0;
  z-index: 50;
  pointer-events: none;
}

.navbar__bar {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  height: 60px;
  padding: 0 12px 0 18px;
  border-radius: 999px;
  border: 1px solid transparent;
  transition: background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease,
    backdrop-filter 0.35s ease;
}

/* Glass effect appears once the page is scrolled */
.navbar--scrolled .navbar__bar {
  background: rgba(251, 247, 240, 0.7);
  border-color: rgba(139, 92, 246, 0.16);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  box-shadow: 0 12px 34px -16px rgba(76, 29, 149, 0.35);
}

.navbar__links {
  display: flex;
  align-items: center;
  gap: 6px;
}

.navbar__link {
  position: relative;
  padding: 8px 16px;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--ink-soft);
  transition: color 0.2s ease, background 0.2s ease;
}

.navbar__link:hover {
  color: var(--violet-700);
  background: var(--lavender-100);
}

.navbar__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.navbar__toggle {
  display: none;
  place-items: center;
  width: 42px;
  height: 42px;
  border: 0;
  border-radius: 50%;
  color: var(--purple-800);
  background: rgba(255, 255, 255, 0.6);
}

.navbar__drawer {
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 8px;
  padding: 12px;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: rgba(251, 247, 240, 0.92);
  border: var(--border-soft);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: var(--shadow-lift);
}

.navbar__drawer-link {
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  font-weight: 500;
  color: var(--purple-800);
}

.navbar__drawer-link:hover {
  background: var(--lavender-100);
}

.navbar__drawer .btn {
  margin-top: 6px;
}

@media (max-width: 800px) {
  .navbar__links {
    display: none;
  }

  .navbar__toggle {
    display: grid;
  }

  .navbar__cta {
    display: none;
  }
}

.hero {
  padding-top: calc(var(--nav-height) + clamp(24px, 5vw, 64px));
  padding-bottom: clamp(56px, 8vw, 96px);
  min-height: 100svh;
  display: flex;
  align-items: center;
}

.hero__inner {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: clamp(24px, 5vw, 72px);
}

.hero__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 26px;
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--violet-700);
  background: rgba(255, 255, 255, 0.7);
  border: var(--border-soft);
  box-shadow: var(--shadow-soft);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.hero__title {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.26em;
  row-gap: 0.02em;
  font-size: clamp(2.7rem, 6.2vw, 5rem);
  font-weight: 800;
  line-height: 1.04;
  color: var(--purple-900);
}

/* Each word is clipped by its mask so it rises into place */
.hero__word-mask {
  display: inline-block;
  overflow: hidden;
  padding-bottom: 0.12em;
  margin-bottom: -0.12em;
}

.hero__word {
  display: inline-block;
  will-change: transform;
}

.hero__text {
  max-width: 520px;
  font-size: clamp(1.02rem, 1.5vw, 1.18rem);
  color: var(--ink-soft);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

/* ---------- Visual ---------- */
.hero__visual {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 460px;
}

.hero__halo {
  position: absolute;
  width: 84%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #fff 0%, var(--lavender-200) 45%, rgba(205, 187, 255, 0.2) 75%);
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: inset 0 0 60px rgba(139, 92, 246, 0.12), 0 40px 80px -40px rgba(109, 40, 217, 0.4);
}

.hero-illustration {
  position: relative;
  z-index: 2;
  width: min(100%, 440px);
}

.hero-illustration svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

/* ---------- Floating chips ---------- */
.floating-layer {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
}

.floating {
  position: absolute;
}

.floating__inner {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px 10px 10px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: var(--shadow-lift);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.floating__inner strong {
  display: block;
  font-family: var(--font-display);
  font-size: 0.92rem;
  line-height: 1.2;
  color: var(--purple-900);
}

.floating__inner small {
  display: block;
  font-size: 0.74rem;
  color: var(--ink-muted);
}

.floating__icon {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 11px;
}

.floating__icon--green {
  color: #0f8a5f;
  background: #d9f5e9;
}

.floating__icon--violet {
  color: var(--violet-700);
  background: var(--lavender-200);
}

.floating--saved {
  top: 8%;
  left: -2%;
}

.floating--budget {
  bottom: 14%;
  left: -6%;
}

.floating--secure {
  top: 20%;
  right: -2%;
}

.floating--coin {
  bottom: 18%;
  right: 4%;
}

.floating--coin .floating__inner {
  padding: 14px;
  border-radius: 50%;
  color: #8a4b08;
  background: linear-gradient(145deg, #ffe6bd, #f4a261);
  border-color: rgba(255, 255, 255, 0.7);
}

/* ---------- Responsive ---------- */
@media (max-width: 960px) {
  .hero {
    min-height: auto;
  }

  .hero__inner {
    grid-template-columns: 1fr;
    text-align: left;
  }

  .hero__visual {
    min-height: 420px;
    margin-top: 12px;
  }
}

@media (max-width: 560px) {
  .hero__actions .btn {
    flex: 1 1 100%;
  }

  .hero__visual {
    min-height: 360px;
  }

  .floating--saved {
    left: 0;
    top: 2%;
  }

  .floating--budget {
    left: 0;
  }

  .floating--secure {
    right: 0;
    top: 12%;
  }

  .floating__inner small {
    display: none;
  }
}

.stats {
  position: relative;
  padding-bottom: clamp(24px, 4vw, 48px);
}

.stats__panel {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: clamp(24px, 4vw, 40px) clamp(12px, 3vw, 32px);
  border-radius: var(--radius-lg);
  color: var(--cream);
  background: linear-gradient(135deg, var(--purple-800), var(--purple-900));
  box-shadow: var(--shadow-lift);
  position: relative;
  overflow: hidden;
}

.stats__panel::before {
  content: '';
  position: absolute;
  top: -60%;
  right: -10%;
  width: 380px;
  height: 380px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(167, 139, 250, 0.4), transparent 70%);
  pointer-events: none;
}

.stats__item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  text-align: center;
}

.stats__item + .stats__item {
  border-left: 1px solid rgba(205, 187, 255, 0.16);
}

.stats__value {
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 4vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  background: linear-gradient(180deg, #fff, var(--lavender-300));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.stats__label {
  font-size: 0.9rem;
  color: var(--lavender-300);
}

@media (max-width: 720px) {
  .stats__panel {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 20px;
  }

  .stats__item:nth-child(3) {
    border-left: 0;
  }
}

.features__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-top: clamp(40px, 6vw, 72px);
}

.feature-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(139, 92, 246, 0.14);
  box-shadow: var(--shadow-soft);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: box-shadow 0.35s ease, border-color 0.35s ease;
}

.feature-card:hover {
  border-color: rgba(139, 92, 246, 0.4);
  box-shadow: var(--shadow-lift);
}

.feature-card__visual {
  height: 190px;
  padding: 22px;
  background: linear-gradient(160deg, var(--lavender-100), var(--lavender-200));
  border-bottom: 1px solid rgba(139, 92, 246, 0.1);
}

.feature-card__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  padding: 26px 28px 30px;
}

.feature-card__icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  margin-bottom: 4px;
  border-radius: 13px;
  color: #fff;
  background: linear-gradient(135deg, var(--violet-500), var(--violet-700));
  box-shadow: 0 10px 20px -8px rgba(109, 40, 217, 0.6);
}

.feature-card__title {
  font-size: 1.35rem;
  font-weight: 700;
}

.feature-card__text {
  color: var(--ink-soft);
}

/* ---------- Mini visuals ---------- */
.fv {
  width: 100%;
  height: 100%;
}

.fv-expense {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
}

.fv-expense__row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 6px 14px -10px rgba(76, 29, 149, 0.5);
  font-size: 0.9rem;
}

.fv-expense__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.fv-expense__name {
  flex: 1;
  font-weight: 500;
  color: var(--purple-800);
}

.fv-expense__amount {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--purple-900);
}

.fv-income {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  padding: 0 6px;
}

.fv-income__bar {
  flex: 1;
  border-radius: 10px 10px 4px 4px;
  background: linear-gradient(180deg, var(--violet-400), var(--lavender-300));
}

.fv-income__bar.is-active {
  background: linear-gradient(180deg, var(--violet-600), var(--violet-400));
  box-shadow: 0 10px 20px -8px rgba(109, 40, 217, 0.6);
}

.fv-budget {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
}

.fv-budget__meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--purple-800);
}

.fv-budget__track {
  height: 10px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.8);
}

.fv-budget__fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--violet-400), var(--violet-700));
}

.fv-analytics svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

@media (max-width: 760px) {
  .features__grid {
    grid-template-columns: 1fr;
  }
}

.about__inner {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: clamp(32px, 6vw, 88px);
}

.about__steps {
  display: flex;
  flex-direction: column;
  gap: 22px;
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
}

.about__step {
  display: flex;
  gap: 18px;
}

.about__step-number {
  flex: none;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  font-family: var(--font-display);
  font-weight: 800;
  color: var(--violet-700);
  background: var(--lavender-100);
  border: var(--border-soft);
}

.about__step h3 {
  margin-bottom: 4px;
  font-size: 1.12rem;
  font-weight: 700;
}

.about__step p {
  color: var(--ink-soft);
}

/* ---------- Goal card ---------- */
.about__visual {
  display: grid;
  place-items: center;
  padding: clamp(20px, 4vw, 44px);
  border-radius: 36px;
  background: linear-gradient(150deg, var(--lavender-200), var(--lavender-100) 60%, var(--cream-deep));
  border: var(--border-soft);
}

.goal-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
  width: min(100%, 340px);
  padding: 28px;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.9);
  box-shadow: var(--shadow-lift);
}

.goal-card__head {
  display: flex;
  align-items: center;
  align-self: stretch;
  gap: 12px;
}

.goal-card__head strong {
  display: block;
  font-family: var(--font-display);
  line-height: 1.2;
}

.goal-card__head small {
  color: var(--ink-muted);
}

.goal-card__icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 13px;
  color: var(--violet-700);
  background: var(--lavender-100);
}

.goal-card__ring {
  position: relative;
  width: 190px;
  height: 190px;
}

.goal-card__ring svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.goal-card__ring-track,
.goal-card__ring-fill {
  fill: none;
  stroke-width: 11;
}

.goal-card__ring-track {
  stroke: var(--lavender-100);
}

.goal-card__ring-fill {
  stroke: url(#ringGradient);
  stroke-linecap: round;
}

.goal-card__ring-label {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.goal-card__ring-label strong {
  font-family: var(--font-display);
  font-size: 2.4rem;
  font-weight: 800;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.goal-card__ring-label small {
  color: var(--ink-muted);
}

.goal-card__note {
  text-align: center;
  font-size: 0.95rem;
  color: var(--ink-soft);
}

.goal-card__note strong {
  color: var(--violet-700);
}

@media (max-width: 900px) {
  .about__inner {
    grid-template-columns: 1fr;
  }
}

.footer {
  margin-top: clamp(24px, 4vw, 48px);
  padding: clamp(40px, 6vw, 64px) 0 28px;
  color: var(--lavender-200);
  background: linear-gradient(180deg, var(--purple-800), var(--purple-900));
  border-radius: 40px 40px 0 0;
}

.footer__inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 28px;
}

.footer__brand {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.footer__brand p {
  max-width: 280px;
  font-size: 0.95rem;
  color: var(--lavender-300);
  opacity: 0.8;
}

.footer__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
}

.footer__nav a {
  font-size: 0.95rem;
  color: var(--lavender-200);
  transition: color 0.2s ease;
}

.footer__nav a:hover {
  color: #fff;
}

.footer__bottom {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid rgba(205, 187, 255, 0.14);
  font-size: 0.85rem;
  color: var(--lavender-300);
  opacity: 0.75;
}
`;
