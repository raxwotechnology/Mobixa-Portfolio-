import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  BRAND, NAV, STATS, CLIENTS, ROLES, VIDEOS, PLANS, COMPARE, TESTIMONIALS,
  VOICE_VIDEOS, WHY_US, GALLERY, STACK, RAXWO, HERO,
} from './portfolioData';
import { PortfolioProvider, useBrand, useKind, useSection, useShotSrcs } from './adminTools';

const EASE = [0.22, 1, 0.36, 1];
const WRAP = 'mx-auto max-w-7xl px-4 lg:px-8';

/* ---------- motion helpers ---------- */

function Reveal({ children, delay = 0, y = 56, x = 0, className = '' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y, x, scale: 0.94, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

// Counts up from 0 when it scrolls into view: "50+", "99.9%", "1M+".
function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const m = String(value).match(/^([\d.]+)(.*)$/);
  const target = m ? parseFloat(m[1]) : 0;
  const decimals = m && m[1].includes('.') ? m[1].split('.')[1].length : 0;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || !m) return undefined;
    const c = animate(0, target, { duration: 1.6, ease: 'easeOut', onUpdate: setN });
    return () => c.stop();
  }, [inView, target]); // eslint-disable-line react-hooks/exhaustive-deps
  return <span ref={ref}>{m ? `${n.toFixed(decimals)}${m[2]}` : value}</span>;
}

// Card tilts a few degrees toward the pointer. Off for visitors who ask for reduced motion.
function Tilt({ children, className = '' }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 18 });
  const sry = useSpring(ry, { stiffness: 200, damping: 18 });
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      {children}
    </motion.div>
  );
}

// Soft drifting colour behind a section.
const Blob = ({ className }) => <div aria-hidden="true" className={`pointer-events-none absolute animate-orb rounded-full blur-3xl motion-reduce:animate-none ${className}`} />;

function Band({ reverse = false }) {
  const words = ['IMEI stock', 'POS billing', 'Repairs', 'Warranty', 'Payroll', 'Online shop', 'AI reports', 'WhatsApp invoices'];
  const half = [...words, ...words];
  return (
    <div aria-hidden="true" className="overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-blue-700 py-4 text-white">
      <div className={`flex w-max gap-10 whitespace-nowrap text-lg font-bold md:text-2xl ${reverse ? 'animate-marquee-rev' : 'animate-marquee'} motion-reduce:animate-none`}>
        {[...half, ...half].map((w, i) => <span key={i} className="flex items-center gap-10">{w}<span className="text-sky-300">✦</span></span>)}
      </div>
    </div>
  );
}

/* ---------- media blocks ---------- */

function Placeholder({ label, className = '' }) {
  return (
    <div className={`flex items-center justify-center bg-gradient-to-br from-blue-100 to-sky-50 text-center ${className}`}>
      <span className="px-3 font-mono text-[10px] uppercase tracking-widest text-blue-400">{label}</span>
    </div>
  );
}

// Tries each src in order, then falls back to a labelled placeholder.
function Img({ srcs, label, className = '' }) {
  const list = [].concat(srcs);
  const [i, setI] = useState(0);
  if (i >= list.length) return <Placeholder label={label} className={className} />;
  return <img src={list[i]} alt={label} loading="lazy" onError={() => setI(i + 1)} className={`${className.includes('object-contain') ? '' : 'object-cover'} ${className}`} />;
}

function Video({ file, youtube, label, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (youtube) return <iframe className={`aspect-video w-full ${className}`} src={`https://www.youtube.com/embed/${youtube}`} title={label} allowFullScreen loading="lazy" />;
  if (failed || !file) {
    return (
      <div className={`relative aspect-video w-full ${className}`}>
        <Placeholder label={label} className="h-full w-full" />
        <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-blue-600 text-2xl text-white shadow-xl shadow-blue-600/40">▶</span>
      </div>
    );
  }
  return <video className={`aspect-video w-full bg-black ${className}`} src={`/portfolio/videos/${file}`} controls preload="metadata" onError={() => setFailed(true)} />;
}

function Laptop({ shot, label }) {
  const srcs = useShotSrcs(shot, 'pc');
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="rounded-t-2xl border-[10px] border-b-[14px] border-slate-900 bg-slate-900 shadow-2xl shadow-blue-900/30">
        <Img key={shot + 'pc'} srcs={srcs} label={label} className="block aspect-[16/10] w-full rounded-md" />
      </div>
      <div className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400" />
    </div>
  );
}

function Tablet({ shot, label }) {
  const srcs = useShotSrcs(shot, 'tab');
  return (
    <div className="mx-auto w-full max-w-md rounded-[1.75rem] border-[12px] border-slate-900 bg-slate-900 shadow-2xl shadow-blue-900/30">
      <Img key={shot + 'tab'} srcs={srcs} label={label} className="block aspect-[4/3] w-full rounded-lg" />
    </div>
  );
}

function Phone({ shot, label, className = 'w-52' }) {
  const srcs = useShotSrcs(shot, 'mobile');
  return (
    <div className={`relative mx-auto rounded-[2.2rem] border-[9px] border-slate-900 bg-slate-900 shadow-2xl shadow-blue-900/30 ${className}`}>
      <div className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-slate-900" />
      <Img key={shot + 'mobile'} srcs={srcs} label={label} className="block aspect-[9/19] w-full rounded-[1.6rem]" />
    </div>
  );
}

function SectionTitle({ id, kicker, title, sub, light = false }) {
  const words = typeof title === 'string' ? title.split(' ') : null;
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      <div id={id} className="scroll-mt-24" />
      <Reveal y={16}>
        <span className={`inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] ${light ? 'bg-white/10 text-sky-200' : 'bg-blue-50 text-blue-700'}`}>{kicker}</span>
      </Reveal>
      <h2 className={`mt-4 text-xl font-bold leading-[1.2] tracking-tight sm:text-2xl md:text-3xl lg:text-4xl ${light ? 'text-white' : 'text-slate-900'}`}>
        {words ? words.map((w, i) => (
          <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.15em] align-bottom">
            <motion.span className="inline-block" initial={{ y: '115%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.07 * i, ease: EASE }}>{w}</motion.span>
          </span>
        )) : (
          <motion.span className="inline-block" initial={{ y: 24, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, ease: EASE }}>{title}</motion.span>
        )}
      </h2>
      <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        className="mx-auto mt-4 h-1 w-14 origin-center rounded-full bg-gradient-to-r from-sky-400 to-blue-600" />
      {sub && <Reveal delay={0.2} y={16}><p className={`mt-4 text-sm sm:text-base md:text-lg ${light ? 'text-blue-100/80' : 'text-slate-500'}`}>{sub}</p></Reveal>}
    </div>
  );
}

const Card = ({ className = '', children }) => (
  <div className={`rounded-3xl border border-blue-100 bg-white shadow-[0_8px_30px_-12px_rgba(30,64,175,0.18)] ${className}`}>{children}</div>
);

/* ---------- header ---------- */

function Header() {
  const BRAND = useBrand();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('overview');
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.section)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('[data-section]').forEach((el) => obs.observe(el));
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { obs.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  const solid = scrolled || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? 'bg-white/90 shadow-sm shadow-blue-900/5 backdrop-blur-xl' : 'bg-transparent'}`}>
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-sky-400 to-blue-600" />
      <div className={`${WRAP} flex h-[68px] items-center justify-between`}>
        <a href="#top" className="flex items-center gap-2.5">
          <img src={BRAND.icon} alt="Mobixa" className="h-9 w-9 rounded-xl bg-white object-contain p-0.5" />
          <span className={`text-xl font-bold tracking-tight transition-colors ${solid ? 'text-slate-900' : 'text-white'}`}>Mobixa</span>
        </a>
        <nav className="hidden items-center gap-0.5 xl:flex">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`}
              className={`relative rounded-full px-3 py-2 text-sm font-semibold transition-colors ${active === id ? (solid ? 'text-blue-700' : 'text-white') : solid ? 'text-slate-600 hover:text-blue-700' : 'text-blue-100/80 hover:text-white'}`}>
              {active === id && <motion.span layoutId="nav-pill" className={`absolute inset-0 -z-10 rounded-full ${solid ? 'bg-blue-50' : 'bg-white/15'}`} transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className={`hidden rounded-full px-5 py-2.5 text-sm font-bold transition sm:inline-block ${solid ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-white text-blue-700 hover:bg-blue-50'}`}>
            Book a demo
          </a>
          <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}
            className={`flex h-11 w-11 items-center justify-center rounded-xl text-2xl xl:hidden ${solid ? 'text-slate-900' : 'text-white'}`}>
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-blue-100 bg-white xl:hidden">
            <div className="grid grid-cols-2 gap-2 p-4">
              {NAV.map(([id, label]) => (
                <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold ${active === id ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-900'}`}>{label}</a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------- hero ---------- */

const ROTATE = ['IMEI stock', 'POS billing', 'Repairs', 'Payroll', 'Online shop', 'AI reports'];

function Hero() {
  const BRAND = useBrand();
  const hero = useSection('hero', HERO);
  const [w, setW] = useState(0);
  const { scrollY } = useScroll();
  const yDev = useTransform(scrollY, [0, 700], [0, -70]);
  const yBlob = useTransform(scrollY, [0, 700], [0, 140]);
  useEffect(() => {
    const t = setInterval(() => setW((x) => (x + 1) % ROTATE.length), 2000);
    return () => clearInterval(t);
  }, []);
  const rise = (d) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: EASE } });

  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-800 to-blue-950 pt-[68px] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,#000_30%,transparent_80%)]" />
      <motion.div aria-hidden="true" style={{ y: yBlob }} className="pointer-events-none absolute -left-24 top-20 h-[380px] w-[380px] animate-orb rounded-full bg-sky-400/30 blur-[100px] motion-reduce:animate-none" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-60 h-[420px] w-[420px] animate-orb rounded-full bg-blue-400/30 blur-[110px] [animation-delay:-7s] motion-reduce:animate-none" />

      <div className={`${WRAP} relative grid items-center gap-10 pb-24 pt-10 md:gap-14 lg:grid-cols-[1fr_1.35fr] lg:pb-36 lg:pt-20`}>
        <div>
          <motion.span {...rise(0)} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold backdrop-blur">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-300" /></span>
            A product of {BRAND.company}
          </motion.span>
          <h1 className="mt-5 text-2xl font-bold leading-[1.15] tracking-tight sm:text-3xl md:text-4xl xl:text-5xl">
            {hero.headline.split(' ').map((w, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                <motion.span className="inline-block" initial={{ y: '115%', rotate: 6 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: 0.7, delay: 0.2 + i * 0.06, ease: EASE }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p {...rise(0.25)} className="mt-5 max-w-xl text-sm leading-relaxed text-blue-100/90 sm:text-base md:text-lg">{hero.sub}</motion.p>
          <motion.div {...rise(0.35)} className="mt-5 flex h-10 items-center gap-3 text-sm font-bold sm:text-base md:text-lg">
            <span className="text-blue-200">Built for</span>
            <span className="relative inline-block h-10 w-44 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span key={w} initial={{ y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -28, opacity: 0 }} transition={{ duration: 0.35 }}
                  className="absolute left-0 top-0 rounded-lg bg-white px-3 py-1 text-blue-700">{ROTATE[w]}</motion.span>
              </AnimatePresence>
            </span>
          </motion.div>
          <motion.div {...rise(0.45)} className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="group animate-glow rounded-full bg-white px-6 py-3 text-sm font-bold text-blue-700 sm:px-8 sm:py-4 sm:text-base shadow-xl shadow-blue-950/30 transition hover:-translate-y-0.5 hover:shadow-2xl">
              Book a free demo <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href="#features" className="rounded-full border-2 border-white/40 px-6 py-3 text-sm font-bold sm:px-8 sm:py-4 sm:text-base transition hover:bg-white/10">See what it does</a>
          </motion.div>
          <motion.ul {...rise(0.55)} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-blue-100">
            {['Free setup & training', 'Works on any device', 'Made in Sri Lanka'].map((t) => <li key={t}>✓ {t}</li>)}
          </motion.ul>
        </div>

        <motion.div style={{ y: yDev }}>
        <motion.div initial={{ opacity: 0, scale: 0.9, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, delay: 0.3, ease: EASE }} className="relative pb-10 md:flex md:items-end md:gap-2 lg:gap-3">
          <div className="min-w-0 basis-[82%] animate-float motion-reduce:animate-none"><Laptop shot="hero-dashboard" label="Admin dashboard (PC)" /></div>
          <div className="mx-auto mt-6 w-28 shrink-0 basis-[18%] md:mx-0 md:mt-0 md:w-28 lg:w-32">
            <div className="animate-float [animation-delay:-3s] motion-reduce:animate-none"><Phone shot="hero-customer" label="Customer UI (Mobile)" className="w-28 md:w-28 lg:w-32" /></div>
          </div>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1 }}
            className="absolute -left-2 top-6 hidden rounded-2xl bg-white px-4 py-3 text-slate-900 shadow-xl sm:block">
            <div className="text-xs font-semibold text-slate-400">Today's sales</div>
            <div className="text-xl font-bold text-blue-700">LKR 192,500</div>
          </motion.div>
        </motion.div>
        </motion.div>
      </div>

      <svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-14 w-full text-white">
        <path fill="currentColor" d="M0 80V40C240 0 480 0 720 30s480 40 720 0v50z" />
      </svg>
    </section>
  );
}

function Clients() {
  const added = useKind('client');
  const list = added.length ? added.map((c) => ({ name: c.name, src: c.imageUrl })) : CLIENTS.map((c) => ({ name: c.name, src: `/portfolio/clients/${c.logo}` }));
  const row = [...list, ...list];
  return (
    <section className="bg-white pb-16 pt-6">
      <div className="text-center text-sm font-bold uppercase tracking-[0.16em] text-slate-400">Trusted by mobile shops across Sri Lanka</div>
      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused] motion-reduce:animate-none">
          {row.map((c, i) => (
            <div key={i} className="flex h-20 w-44 items-center justify-center overflow-hidden rounded-2xl border border-blue-100 bg-blue-50/50 p-3 transition hover:-translate-y-1 hover:border-blue-300 hover:bg-white">
              <Img srcs={c.src} label={c.name} className="h-full w-full object-contain grayscale transition hover:grayscale-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- overview ---------- */

function Overview() {
  const BRAND = useBrand();
  const stats = useSection('stats', STATS);
  const steps = [
    ['📦', 'Add Product', 'Scan a barcode, select a phone, or search by item name and IMEI.'],
    ['🧮', 'Auto Total', 'Taxes, discounts and payable totals update automatically on the invoice.'],
    ['✅', 'Done', 'Take payment, print or WhatsApp the receipt, and log the sale instantly.'],
  ];
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % 3), 3200);
    return () => clearInterval(t);
  }, [step]);
  const ring = (n) => (step === n ? 'border-blue-500 shadow-[0_0_0_4px_rgba(59,130,246,0.15)]' : 'border-blue-100');

  return (
    <section data-section="overview" className={`${WRAP} py-14 md:py-20`}>
      <SectionTitle id="overview" kicker="Overview" title={<>Mobixa by <span className="text-blue-600">{BRAND.company}</span></>}
        sub="Built with real mobile shop owners. Everything your shop does every day, in one place." />

      <div className="mb-16 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(([e, n, l], i) => (
          <Reveal key={l} delay={i * 0.08}>
            <Tilt className="h-full">
            <div className="group h-full rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-4 text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-1.5 md:p-6">
              <div className="text-2xl transition md:text-3xl group-hover:scale-110">{e}</div>
              <div className="mt-3 text-2xl font-bold tracking-tight md:text-4xl"><Counter value={n} /></div>
              <div className="mt-1 text-sm text-blue-100">{l}</div>
            </div>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <Card className="h-full p-6 md:p-8">
            <h3 className="mb-5 text-xl font-bold md:text-2xl">Complete a sale in 3 steps</h3>
            <div className="space-y-3">
              {steps.map(([e, t, d], i) => (
                <button type="button" key={t} onClick={() => setStep(i)}
                  className={`relative block w-full overflow-hidden rounded-2xl border-2 p-4 text-left transition ${step === i ? 'border-blue-500 bg-blue-50' : 'border-blue-100 hover:bg-blue-50/50'}`}>
                  <span className="flex gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl shadow-sm">{e}</span>
                    <span>
                      <span className="block text-xs font-bold tracking-widest text-blue-600">STEP {i + 1}</span>
                      <span className="block font-bold text-slate-900">{t}</span>
                      <span className="block text-sm text-slate-500">{d}</span>
                    </span>
                  </span>
                  {step === i && <motion.span key={step} initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 3.2, ease: 'linear' }} className="absolute bottom-0 left-0 h-1 bg-blue-500" />}
                </button>
              ))}
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-[0_8px_30px_-12px_rgba(30,64,175,0.25)]">
            <div className="flex items-center justify-between bg-gradient-to-r from-blue-700 to-blue-900 px-6 py-4 text-white">
              <div>
                <div className="text-[11px] font-semibold tracking-widest text-blue-200">BILLING PREVIEW</div>
                <div className="font-bold">Mobixa POS Billing</div>
              </div>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs"># Invoice #20264</span>
            </div>
            <div className="grid gap-4 p-4 md:grid-cols-[1.3fr_1fr]">
              <div className={`rounded-2xl border-2 p-4 transition ${ring(0)}`}>
                <div className="text-[11px] font-semibold tracking-widest text-slate-400">ADD PRODUCT</div>
                <div className="mb-3 font-bold">Invoice builder</div>
                {[['iPhone 13 128GB', 'IMEI 356789123456789', '185,000'], ['Tempered Glass', 'Accessory', '3,500'], ['Fast Charger', 'Accessory', '6,500']].map(([n, s, p]) => (
                  <div key={n} className="mb-2 flex items-center justify-between rounded-xl bg-blue-50/70 px-3 py-2.5">
                    <div><div className="text-sm font-semibold">{n}</div><div className="text-[11px] text-slate-400">{s}</div></div>
                    <div className="text-sm font-bold">LKR {p}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <div className={`rounded-2xl border-2 p-4 text-sm transition ${ring(1)}`}>
                  <div className="mb-2 font-bold">Auto total</div>
                  {[['Subtotal', '195,000'], ['Discount', '2,500'], ['Tax', '0']].map(([k, v]) => (
                    <div key={k} className="flex justify-between py-1 text-slate-500"><span>{k}</span><span>LKR {v}</span></div>
                  ))}
                  <div className="mt-2 flex justify-between border-t border-blue-100 pt-2 font-bold"><span>Payable</span><span className="text-lg text-blue-700">LKR 192,500</span></div>
                </div>
                <div className={`rounded-2xl border-2 p-4 text-sm transition ${ring(2)}`}>
                  <div className="mb-2 font-bold">Done</div>
                  <div className="mb-2 rounded-xl bg-emerald-50 px-3 py-2 font-medium text-emerald-700">Payment received and receipt sent</div>
                  <div className="flex justify-between py-1 text-slate-500"><span>Cash</span><span>LKR 100,000</span></div>
                  <div className="flex justify-between py-1 text-slate-500"><span>Card</span><span>LKR 92,500</span></div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- features by role ---------- */

function Features({ initialRole }) {
  const roles = useSection('roles', ROLES);
  const [roleId, setRoleId] = useState(() => roles.some((r) => r.id === initialRole) ? initialRole : roles[0]?.id);
  const [device, setDevice] = useState('pc');
  const role = roles.find((r) => r.id === roleId) ?? roles[0];
  if (!role) return null;

  return (
    <section data-section="features" className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-14 md:py-20">
      <Blob className="-left-24 top-40 h-80 w-80 bg-sky-200/40" />
      <div className={`${WRAP} relative`}>
        <SectionTitle id="features" kicker="Features by user role" title="Every user gets their own screen"
          sub="Pick a role to see what they can do, step by step, with real screenshots on PC, tablet and mobile." />

        <div className="sticky top-[68px] z-30 -mx-4 mb-8 overflow-x-auto bg-blue-50/80 px-4 py-3 backdrop-blur lg:static lg:bg-transparent lg:backdrop-blur-none">
          <div className="mx-auto flex w-max gap-2 rounded-full bg-white p-1.5 shadow-md shadow-blue-900/5">
            {roles.map((r) => (
              <button type="button" key={r.id} onClick={() => setRoleId(r.id)}
                className={`relative whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${role.id === r.id ? 'text-white' : 'text-slate-600 hover:text-blue-700'}`}>
                {role.id === r.id && <motion.span layoutId="role-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg shadow-blue-600/30" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <span className="relative">{r.emoji} {r.name}</span>
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.p key={role.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="mx-auto mb-6 max-w-2xl text-center text-base font-semibold text-slate-700 md:text-xl">{role.emoji} {role.intro}</motion.p>
        </AnimatePresence>

        <div id={role.id === 'customer' ? 'customers' : undefined} className="mb-10 flex scroll-mt-24 justify-center gap-2">
          {[['pc', '💻', 'PC'], ['tab', '📟', 'Tablet'], ['mobile', '📱', 'Mobile']].map(([d, e, l]) => (
            <button type="button" key={d} onClick={() => setDevice(d)}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition ${device === d ? 'bg-slate-900 text-white shadow-lg' : 'border border-blue-100 bg-white text-slate-600 hover:border-blue-300'}`}>
              {e} {l}
            </button>
          ))}
        </div>

        <div className="space-y-8">
          {role.modules.map((m, idx) => {
            const label = `${role.name} — ${m.title}`;
            return (
              <motion.div data-section={role.id === 'customer' && idx === 0 ? 'customers' : undefined}
                key={`${role.id}-${m.shot}`} initial={{ opacity: 0, x: idx % 2 ? 80 : -80, scale: 0.95 }} whileInView={{ opacity: 1, x: 0, scale: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, ease: EASE }}>
                <Card className="grid items-center gap-6 p-4 sm:p-6 md:gap-8 md:p-10 lg:grid-cols-2">
                  <div className={idx % 2 ? 'lg:order-2' : ''}>
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-sky-50 text-4xl">{m.emoji}</div>
                    <h3 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">{m.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 sm:text-base md:text-lg">{m.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {m.subtopics.map((s) => <span key={s} className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 sm:text-xs">✓ {s}</span>)}
                    </div>
                    <div className="mt-7">
                      <div className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400">How to use</div>
                      <ol className="relative space-y-4 border-l-2 border-blue-100 pl-6">
                        {m.steps.map((s, i) => (
                          <motion.li key={s} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }} className="relative">
                            <span className="absolute -left-[37px] flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white ring-4 ring-white">{i + 1}</span>
                            <span className="text-sm text-slate-700 sm:text-base">{s}</span>
                          </motion.li>
                        ))}
                      </ol>
                    </div>
                  </div>
                  <div className={`overflow-hidden ${idx % 2 ? 'lg:order-1' : ''}`}>
                    <AnimatePresence mode="wait">
                      <motion.div key={device} initial={{ opacity: 0, scale: 0.94, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35 }} className="p-3">
                        {device === 'pc' && <Laptop shot={m.shot} label={`${label} (PC)`} />}
                        {device === 'tab' && <Tablet shot={m.shot} label={`${label} (Tablet)`} />}
                        {device === 'mobile' && <Phone shot={m.shot} label={`${label} (Mobile)`} />}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- videos ---------- */

function Videos() {
  const added = useKind('video');
  const videos = added.length ? added : VIDEOS;
  return (
    <section data-section="videos" className={`${WRAP} py-14 md:py-20`}>
      <SectionTitle id="videos" kicker="Feature videos" title="Watch it work, one feature at a time" />
      <div className="space-y-8">
        {videos.map((v, idx) => (
          <Reveal key={v.id ?? v.title}>
            <Card className="grid items-center gap-8 overflow-hidden p-5 md:p-8 lg:grid-cols-[1.4fr_1fr]">
              <div className={`overflow-hidden rounded-2xl shadow-xl shadow-blue-900/10 ${idx % 2 ? 'lg:order-2' : ''}`}>
                <Video file={v.file} youtube={v.youtube} label={v.title} />
              </div>
              <div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold tracking-widest text-blue-700">VIDEO {idx + 1}</span>
                <h3 className="mt-3 text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">{v.title}</h3>
                <div className="mt-5 space-y-3">
                  {v.steps.map((s, i) => (
                    <div key={s} className="flex items-start gap-3 rounded-2xl bg-blue-50/70 p-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">{i + 1}</span>
                      <span className="pt-0.5 text-sm text-slate-700 sm:text-base">{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- pricing ---------- */

function Pricing() {
  const plans = useSection('plans', PLANS);
  const compare = useSection('compare', COMPARE);
  const [cur, setCur] = useState('lkr');
  const price = (p) => (p[cur] == null ? 'Custom' : cur === 'lkr' ? `LKR ${p.lkr.toLocaleString()}` : `${p.usd} USDT`);

  return (
    <section data-section="pricing" className="relative overflow-hidden bg-gradient-to-b from-blue-950 via-blue-900 to-blue-950 py-24 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-80 w-[640px] -translate-x-1/2 rounded-full bg-blue-500/30 blur-[120px]" />
      <div className={`${WRAP} relative`}>
        <SectionTitle id="pricing" light kicker="Pricing" title="Simple plans for every shop" />
        <div className="-mt-6 mb-12 flex justify-center">
          <div className="relative inline-flex rounded-full bg-white/10 p-1 backdrop-blur">
            {[['lkr', 'LKR'], ['usd', 'USDT']].map(([c, l]) => (
              <button type="button" key={c} onClick={() => setCur(c)} className={`relative rounded-full px-7 py-2 text-sm font-bold transition-colors ${cur === c ? 'text-blue-800' : 'text-white/70'}`}>
                {cur === c && <motion.span layoutId="cur-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="relative">{l}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 pt-4 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <div className={`relative flex h-full flex-col rounded-3xl p-7 transition hover:-translate-y-2 ${p.popular ? 'bg-white text-slate-900 shadow-[0_20px_60px_-10px_rgba(56,189,248,0.55)] lg:-mt-4 lg:pb-11' : 'bg-white/[0.06] ring-1 ring-white/15 backdrop-blur'}`}>
                {p.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-4 py-1 text-xs font-bold tracking-wide text-white">⭐ MOST POPULAR</span>}
                <div className="text-3xl">{p.emoji}</div>
                <h3 className="mt-2 text-xl font-bold md:text-2xl">{p.name}</h3>
                <p className={`text-sm ${p.popular ? 'text-slate-500' : 'text-blue-100/70'}`}>{p.for}</p>
                <div className="mt-5 min-h-[40px]">
                  <AnimatePresence mode="wait">
                    <motion.div key={cur} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.25 }} className="text-2xl font-bold tracking-tight md:text-3xl">{price(p)}</motion.div>
                  </AnimatePresence>
                </div>
                {p[cur] != null && <div className={`text-sm ${p.popular ? 'text-slate-500' : 'text-blue-100/70'}`}>per month</div>}
                <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5"><span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${p.popular ? 'bg-blue-100 text-blue-700' : 'bg-white/15 text-sky-200'}`}>✓</span>{f}</li>
                  ))}
                </ul>
                <a href="#contact" className={`mt-8 rounded-full py-3.5 text-center font-bold transition ${p.popular ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/30 hover:from-blue-700 hover:to-blue-800' : 'border border-white/30 hover:bg-white/10'}`}>
                  {p[cur] == null ? '📞 Contact sales' : '🚀 Start free trial'}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <h3 className="mb-6 mt-16 text-center text-2xl font-bold tracking-tight md:mt-24 md:text-3xl">Compare plans</h3>
        <Reveal>
          <div className="overflow-x-auto rounded-3xl bg-white/[0.06] ring-1 ring-white/15 backdrop-blur">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="bg-white/10">
                  <th className="p-4 text-left">Feature</th>
                  {plans.map((p) => <th key={p.id} className={`p-4 ${p.popular ? 'text-sky-300' : ''}`}>{p.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {compare.map(([feat, ...vals]) => (
                  <tr key={feat} className="border-t border-white/10 transition hover:bg-white/5">
                    <td className="p-4 text-blue-50">{feat}</td>
                    {vals.map((v, i) => (
                      <td key={i} className="p-4 text-center">
                        {v === true ? <span className="font-bold text-sky-300">✓</span> : v === false ? <span className="text-white/25">—</span> : <span className="font-semibold">{v}</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- feedback ---------- */

function Feedback() {
  const addedT = useKind('testimonial');
  const addedV = useKind('voice');
  const testimonials = addedT.length ? addedT : TESTIMONIALS;
  const voices = addedV.length ? addedV : VOICE_VIDEOS;
  return (
    <section data-section="feedback" className={`${WRAP} py-16 md:py-24`}>
      <SectionTitle id="feedback" kicker="Client feedback" title="What shop owners say" />
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.id ?? i} delay={i * 0.1}>
            <Card className="relative h-full overflow-hidden p-7 transition hover:-translate-y-1.5">
              <span aria-hidden="true" className="absolute -right-2 -top-6 text-[110px] font-black leading-none text-blue-50">”</span>
              <div className="relative text-lg tracking-widest text-amber-400">{'★'.repeat(t.rating)}</div>
              <p className="relative mt-4 text-sm leading-relaxed text-slate-700 sm:text-base md:text-lg">“{t.text}”</p>
              <div className="relative mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 font-bold text-white">{t.name[0]}</span>
                <div><div className="font-bold">{t.name}</div><div className="text-sm text-slate-500">{t.shop}</div></div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <h3 className="mb-8 mt-14 text-center text-2xl font-bold tracking-tight md:mt-20 md:text-3xl">In their own voice</h3>
      <div className="grid gap-6 md:grid-cols-3">
        {voices.map((v, i) => (
          <Reveal key={v.id ?? v.file} delay={i * 0.1}>
            <Card className="overflow-hidden transition hover:-translate-y-1.5">
              <Video file={v.file} youtube={v.youtube} label={`${v.name} — ${v.shop}`} />
              <div className="p-4"><div className="font-bold">{v.name}</div><div className="text-sm text-slate-500">{v.shop}</div></div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- why us ---------- */

function WhyUs() {
  const why = useSection('why', WHY_US);
  return (
    <section className="relative overflow-hidden bg-blue-50 py-16 md:py-24">
      <Blob className="-left-20 top-10 h-72 w-72 bg-sky-300/30" />
      <Blob className="-right-20 bottom-0 h-80 w-80 bg-blue-300/30 [animation-delay:-6s]" />
      <div className={`${WRAP} relative`}>
        <SectionTitle kicker="Why choose us" title="Why shops choose Mobixa" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {why.map(([e, t, d], i) => (
            <Reveal key={t} delay={(i % 4) * 0.08}>
              <Tilt className="h-full">
              <div className="group h-full rounded-3xl border border-blue-100 bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-600/15">
                <div style={{ animationDelay: `-${(i % 4) * 1.2}s` }} className={`flex h-14 w-14 animate-float items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 text-2xl shadow-lg shadow-blue-600/30 motion-reduce:animate-none ${t === 'Made in Sri Lanka' ? 'text-white' : ''}`}>{e}</div>
                <h3 className="mt-4 text-base font-bold tracking-tight md:text-xl">{t}</h3>
                <p className="mt-1.5 text-sm text-slate-600 md:text-base">{d}</p>
              </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- gallery ---------- */

function Gallery() {
  const [filter, setFilter] = useState('all');
  const [zoom, setZoom] = useState(null);
  const added = useKind('gallery');
  const all = added.length
    ? added.map((g) => ({ file: g.id, label: g.title, type: g.galleryType, src: g.imageUrl }))
    : GALLERY.map((g) => ({ ...g, src: `/portfolio/gallery/${g.file}` }));
  const items = all.filter((g) => filter === 'all' || g.type === filter);

  useEffect(() => {
    if (!zoom) return undefined;
    const onKey = (e) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);

  return (
    <section data-section="gallery" className={`${WRAP} py-16 md:py-24`}>
      <SectionTitle id="gallery" kicker="Gallery" title="The system & the shops using it" />
      <div className="mb-10 flex justify-center gap-2">
        {[['all', '🌟 All'], ['system', '💻 System'], ['shop', '🏪 In shops']].map(([f, l]) => (
          <button type="button" key={f} onClick={() => setFilter(f)} className={`relative rounded-full px-6 py-2.5 text-sm font-bold transition-colors ${filter === f ? 'text-white' : 'border border-blue-100 bg-white text-slate-700 hover:border-blue-300'}`}>
            {filter === f && <motion.span layoutId="gal-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg shadow-blue-600/30" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="relative">{l}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map((g) => (
            <motion.button layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35 }}
              type="button" key={g.file} onClick={() => setZoom(g)} className="group relative overflow-hidden rounded-2xl text-left shadow-md shadow-blue-900/10">
              <Img srcs={g.src} label={g.label} className="aspect-square w-full transition duration-500 group-hover:scale-110" />
              <span className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 translate-y-2 p-3 text-sm font-bold text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">{g.label}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {zoom && (
          <motion.div role="dialog" aria-label={zoom.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-blue-950/90 p-4 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} className="max-h-full max-w-5xl overflow-hidden rounded-2xl bg-white">
              <Img srcs={zoom.src} label={zoom.label} className="max-h-[80vh] w-full object-contain" />
              <div className="p-3 text-center font-bold">{zoom.label}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------- stack ---------- */

function Stack() {
  const stack = useSection('stack', STACK);
  return (
    <section data-section="stack" className="relative overflow-hidden bg-gradient-to-b from-white to-blue-50 py-16 md:py-24">
      <Blob className="-right-24 top-0 h-80 w-80 bg-sky-200/40" />
      <div className={`${WRAP} relative`}>
        <SectionTitle id="stack" kicker="Tech stack" title="Modern, fast and reliable" sub="Hosted on trusted cloud servers with daily backups." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stack.map((s, i) => (
            <Reveal key={s.group} delay={i * 0.08}>
              <Tilt className="h-full">
              <Card className="h-full p-6">
                <h3 className="mb-4 text-base font-bold text-blue-800 md:text-lg">{s.group}</h3>
                <div className="grid grid-cols-2 gap-3">
                  {s.items.map(([e, n]) => (
                    <motion.div whileHover={{ y: -4, scale: 1.04 }} key={n} className="flex cursor-default flex-col items-center gap-1 rounded-2xl bg-blue-50 p-4 text-center">
                      <span className="text-3xl">{e}</span>
                      <span className="text-xs font-bold text-slate-700">{n}</span>
                    </motion.div>
                  ))}
                </div>
              </Card>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- about ---------- */

function About() {
  const BRAND = useBrand();
  const about = useSection('about', RAXWO);
  const websites = about.websites.map((w, i) => ({ images: RAXWO.websites[i]?.images ?? [], ...w }));
  return (
    <section data-section="about" className={`${WRAP} py-16 md:py-24`}>
      <SectionTitle id="about" kicker="About us" title={`About ${BRAND.company}`} sub={about.about} />
      <div className="mb-16 grid gap-5 md:grid-cols-3">
        {about.values.map(([e, t, d], i) => (
          <Reveal key={t} delay={i * 0.1}>
            <div className="h-full rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-7 text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-1.5">
              <div className="text-4xl">{e}</div>
              <h3 className="mt-3 text-xl font-bold md:text-2xl">{t}</h3>
              <p className="mt-1.5 text-sm text-blue-100 md:text-base">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        {websites.map((w, i) => (
          <Reveal key={w.name} delay={i * 0.1}>
            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold">🌐 {w.name}</h3>
                {w.url && <a href={w.url} target="_blank" rel="noreferrer" className="rounded-full bg-blue-600 px-4 py-1.5 text-sm font-bold text-white hover:bg-blue-700">Visit ↗</a>}
              </div>
              <div className="overflow-hidden rounded-xl border border-blue-100">
                <div className="flex gap-1.5 bg-blue-50 px-3 py-2"><span className="h-2.5 w-2.5 rounded-full bg-red-300" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-300" /></div>
                <Img srcs={`/portfolio/raxwo/${w.images[0]}`} label={`${w.name} — home`} className="aspect-[16/9] w-full" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {w.images.slice(1).map((img) => (
                  <Img key={img} srcs={`/portfolio/raxwo/${img}`} label={w.name} className="aspect-[16/10] w-full rounded-xl border border-blue-100" />
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- contact ---------- */

function Contact() {
  const BRAND = useBrand();
  const plans = useSection('plans', PLANS);
  const [sent, setSent] = useState(false);

  // shortcut: no backend inbox, so the form opens WhatsApp with the message filled in. Add an API route if leads must be stored.
  const submit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const text = `Hi Mobixa 👋\nName: ${f.name}\nShop: ${f.shop}\nPhone: ${f.phone}\nEmail: ${f.email || '-'}\nPlan: ${f.plan}\n\n${f.message}`;
    window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setSent(true);
  };

  const input = 'mt-1.5 w-full rounded-xl border-2 border-blue-100 bg-blue-50/40 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:shadow-[0_0_0_4px_rgba(59,130,246,0.12)]';
  return (
    <section data-section="contact" className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24">
      <div className={`${WRAP} grid gap-8 lg:grid-cols-[1fr_1.3fr]`}>
        <Reveal>
          <div id="contact" className="relative h-full scroll-mt-24 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 p-8 text-white shadow-2xl shadow-blue-700/30 md:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-300/30 blur-3xl" />
            <span className="relative inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em]">Contact us</span>
            <h2 className="relative mt-4 text-xl font-bold leading-tight tracking-tight sm:text-2xl md:text-3xl">Book your free demo</h2>
            <p className="relative mt-3 text-sm text-blue-100 md:text-base">Tell us about your shop. We will show you Mobixa live and set it up for you.</p>
            <div className="relative mt-8 space-y-3">
              {[['💬', 'WhatsApp', BRAND.phone, `https://wa.me/${BRAND.whatsapp}`], ['✉️', 'Email', BRAND.email, `mailto:${BRAND.email}`], ['📍', 'Location', BRAND.address, null]].map(([e, k, v, href]) => (
                <div key={k} className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 backdrop-blur transition hover:bg-white/20">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl">{e}</span>
                  <div><div className="text-xs text-blue-200">{k}</div>{href ? <a href={href} className="font-bold hover:underline">{v}</a> : <div className="font-bold">{v}</div>}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="p-6 md:p-10">
            {sent ? (
              <div className="py-16 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }} className="text-6xl">🎉</motion.div>
                <h3 className="mt-4 text-2xl font-bold md:text-3xl">Thank you!</h3>
                <p className="mt-2 text-slate-500">Send the WhatsApp message that just opened and our team will reply soon.</p>
                <button type="button" onClick={() => setSent(false)} className="mt-6 font-bold text-blue-600">Send another →</button>
              </div>
            ) : (
              <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-bold">Your name *<input name="name" required maxLength={80} className={input} /></label>
                <label className="text-sm font-bold">Shop name *<input name="shop" required maxLength={80} className={input} /></label>
                <label className="text-sm font-bold">Phone *<input name="phone" type="tel" required pattern="[0-9+\s\-]{9,15}" title="Phone number, e.g. 0771234567" className={input} /></label>
                <label className="text-sm font-bold">Email<input name="email" type="email" maxLength={120} className={input} /></label>
                <label className="text-sm font-bold sm:col-span-2">Interested plan
                  <select name="plan" className={input}>{plans.map((p) => <option key={p.id}>{p.name}</option>)}<option>Not sure yet</option></select>
                </label>
                <label className="text-sm font-bold sm:col-span-2">Message *<textarea name="message" required rows={4} maxLength={1000} className={input} /></label>
                <button className="animate-glow rounded-full bg-gradient-to-r from-blue-600 to-blue-700 py-4 text-base font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:shadow-xl sm:col-span-2">📨 Send message</button>
              </form>
            )}
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- footer + floating actions ---------- */

function Footer() {
  const BRAND = useBrand();
  const roles = useSection('roles', ROLES);
  return (
    <footer className="bg-blue-950 text-blue-200/80">
      <div className={`${WRAP} grid gap-10 py-16 md:grid-cols-4`}>
        <div>
          <div className="flex items-center gap-2.5">
            <img src={BRAND.icon} alt="" className="h-10 w-10 rounded-xl bg-white object-contain p-0.5" />
            <span className="text-2xl font-bold text-white">Mobixa</span>
          </div>
          <p className="mt-4 text-sm">{BRAND.tagline}</p>
          <p className="mt-2 text-sm">A product of {BRAND.company}</p>
        </div>
        <div>
          <h4 className="mb-4 font-bold text-white">Explore</h4>
          <ul className="grid grid-cols-2 gap-2 text-sm">{NAV.map(([id, l]) => <li key={id}><a href={`#${id}`} className="transition hover:text-white">{l}</a></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-4 font-bold text-white">For roles</h4>
          <ul className="space-y-2 text-sm">{roles.map((r) => <li key={r.id}>{r.emoji} {r.name}</li>)}</ul>
        </div>
        <div>
          <h4 className="mb-4 font-bold text-white">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>💬 <a href={`https://wa.me/${BRAND.whatsapp}`} className="hover:text-white">{BRAND.phone}</a></li>
            <li>✉️ <a href={`mailto:${BRAND.email}`} className="hover:text-white">{BRAND.email}</a></li>
            <li>📍 {BRAND.address}</li>
          </ul>
        </div>
      </div>
      <div className="flex items-center justify-center gap-3 border-t border-white/10 py-5 text-xs">
        <span>© {new Date().getFullYear()} {BRAND.company}. All rights reserved.</span>
        <a href="/admin/login" aria-label="Login" title="Login" className="text-blue-400/60 transition hover:text-white">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
        </a>
      </div>
    </footer>
  );
}

function FloatingActions() {
  const BRAND = useBrand();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {show && (
          <motion.a href="#top" aria-label="Back to top" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl font-bold text-blue-700 shadow-lg shadow-blue-900/20 transition hover:-translate-y-1">↑</motion.a>
        )}
      </AnimatePresence>
      <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full animate-glow bg-[#25D366] text-2xl text-white shadow-xl shadow-green-600/30 transition hover:scale-110">💬</a>
    </div>
  );
}

export default function Portfolio({ section }) {
  return (
    <PortfolioProvider>
      <MotionConfig reducedMotion="user">
      {/* The site defaults to a dark theme; this page is light-only, so force light form controls/scrollbars. */}
      <div className="mobixa-page overflow-x-clip bg-white text-slate-900" style={{ colorScheme: 'light' }}>
        <Header />
        <Hero />
        <Clients />
        <Overview />
        <Band />
        <Features initialRole={section === 'customers' ? 'customer' : undefined} />
        <Videos />
        <Pricing />
        <Feedback />
        <WhyUs />
        <Band reverse />
        <Gallery />
        <Stack />
        <About />
        <Contact />
        <Footer />
        <FloatingActions />
      </div>
      </MotionConfig>
    </PortfolioProvider>
  );
}
