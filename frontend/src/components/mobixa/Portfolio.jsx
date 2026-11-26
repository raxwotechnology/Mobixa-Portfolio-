import { useEffect, useState } from 'react';
import {
  BRAND, NAV, STATS, CLIENTS, ROLES, VIDEOS, PLANS, COMPARE, TESTIMONIALS,
  VOICE_VIDEOS, WHY_US, GALLERY, STACK, RAXWO, HERO,
} from './portfolioData';
import { PortfolioProvider, useBrand, useKind, useSection, useShotSrcs } from './adminTools';

/* ---------- small building blocks ---------- */

function Placeholder({ label, className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-1 bg-stone-200 text-center text-stone-500 ${className}`}>
      <span className="px-3 font-mono text-[10px] uppercase tracking-widest">{label}</span>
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
  if (youtube) {
    return <iframe className={`w-full aspect-video ${className}`} src={`https://www.youtube.com/embed/${youtube}`} title={label} allowFullScreen loading="lazy" />;
  }
  if (failed || !file) return <Placeholder label={label} className={`w-full aspect-video ${className}`} />;
  return <video className={`w-full aspect-video bg-black ${className}`} src={`/portfolio/videos/${file}`} controls preload="metadata" onError={() => setFailed(true)} />;
}

function Laptop({ shot, label }) {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="rounded-t-2xl border-[10px] border-b-[14px] border-stone-900 bg-stone-900 shadow-2xl">
        <Img key={shot + 'pc'} srcs={useShotSrcs(shot, 'pc')} label={label} className="block aspect-[16/10] w-full rounded-md" />
      </div>
      <div className="mx-auto h-3 w-[108%] -transtone-x-[3.7%] rounded-b-xl bg-stone-300" />
    </div>
  );
}

function Tablet({ shot, label }) {
  return (
    <div className="mx-auto w-full max-w-md rounded-[1.75rem] border-[12px] border-stone-900 bg-stone-900 shadow-2xl">
      <Img key={shot + 'tab'} srcs={useShotSrcs(shot, 'tab')} label={label} className="block aspect-[4/3] w-full rounded-lg" />
    </div>
  );
}

function Phone({ shot, label, className = 'w-52' }) {
  return (
    <div className={`relative mx-auto rounded-[2.2rem] border-[9px] border-stone-900 bg-stone-900 shadow-2xl ${className}`}>
      <div className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -transtone-x-1/2 rounded-md bg-stone-900" />
      <Img key={shot + 'mobile'} srcs={useShotSrcs(shot, 'mobile')} label={label} className="block aspect-[9/19] w-full rounded-[1.6rem]" />
    </div>
  );
}

function SectionTitle({ id, kicker, title, sub }) {
  return (
    <div id={id} className="mb-12 scroll-mt-24 border-t-2 border-stone-900 pt-4">
      <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-blue-700">{kicker}</span>
      <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-stone-900 md:text-5xl">{title}</h2>
      {sub && <p className="mt-4 max-w-2xl text-lg text-stone-600">{sub}</p>}
    </div>
  );
}

const Card = ({ className = '', children }) => (
  <div className={`rounded-lg border border-stone-300 bg-white ${className}`}>{children}</div>
);

/* ---------- header ---------- */

function Header() {
  const BRAND = useBrand();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('overview');

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.section)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('[data-section]').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-300 bg-[#f6f4ef]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <a href="#top" className="flex items-center gap-2">
          <img src={BRAND.icon} alt="Mobixa" className="h-9 w-9 rounded-lg object-contain" />
          <span className="text-xl font-bold tracking-tight text-stone-900">Mobi<span className="text-blue-700">xa</span></span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`}
              className={`px-3 py-1.5 text-sm font-medium transition ${active === id ? 'text-blue-700 underline decoration-2 underline-offset-[10px]' : 'text-stone-600 hover:text-stone-900'}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className="hidden rounded-md bg-stone-900 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700 sm:inline-block">
            Book a demo
          </a>
          <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-lg p-2 text-2xl lg:hidden">
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
      {open && (
        <nav className="grid grid-cols-2 gap-2 border-t border-stone-200 bg-white p-4 lg:hidden">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
              className={`rounded-md border px-4 py-2.5 text-sm font-semibold ${active === id ? 'border-blue-700 text-blue-700' : 'border-stone-300 text-stone-700'}`}>
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

/* ---------- sections ---------- */

function Hero() {
  const BRAND = useBrand();
  const hero = useSection('hero', HERO);
  return (
    <section id="top" className="border-b border-stone-300">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:py-24">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-stone-500">A product of {BRAND.company}</p>
          <h1 className="mt-5 text-5xl font-bold leading-[0.98] tracking-tight text-stone-900 md:text-7xl">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
            {hero.sub}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#contact" className="rounded-md bg-blue-700 px-7 py-3.5 font-semibold text-white hover:bg-blue-800">Book a free demo</a>
            <a href="#features" className="font-semibold text-stone-900 underline decoration-2 underline-offset-8 hover:text-blue-700">See what it does</a>
          </div>
          <div className="mt-12 flex items-center gap-4 border-t border-stone-300 pt-6">
            <img src={BRAND.logo} alt="Mobixa, Mobile Shop ERP" className="h-14 w-auto object-contain" />
            <span className="text-sm text-stone-500">{BRAND.tagline}</span>
          </div>
        </div>
        <div className="relative pb-10">
          <Laptop shot="hero-dashboard" label="Admin dashboard (PC)" />
          <div className="absolute -bottom-2 right-0 md:right-6">
            <Phone shot="hero-customer" label="Customer UI (Mobile)" className="w-32 md:w-40" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Clients() {
  const added = useKind('client');
  const list = added.length ? added.map((c) => ({ name: c.name, src: c.imageUrl })) : CLIENTS.map((c) => ({ name: c.name, src: `/portfolio/clients/${c.logo}` }));
  const row = [...list, ...list];
  return (
    <section data-section="customers" className="border-b border-stone-300 bg-white py-10">
      <div id="customers" className="mx-auto max-w-7xl scroll-mt-24 px-4 font-mono text-xs uppercase tracking-[0.18em] text-stone-500 lg:px-8">Trusted by mobile shops across Sri Lanka</div>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
          {row.map((c, i) => (
            <div key={i} className="flex h-16 w-40 items-center justify-center overflow-hidden px-3">
              <Img srcs={c.src} label={c.name} className="h-full w-full object-contain grayscale opacity-70 transition hover:opacity-100 hover:grayscale-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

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
    const t = setInterval(() => setStep((s) => (s + 1) % 3), 2500);
    return () => clearInterval(t);
  }, []);
  const ring = (n) => (step === n ? 'ring-2 ring-blue-700' : '');

  return (
    <section data-section="overview" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <SectionTitle id="overview" kicker="Overview" title={<>Mobixa by {BRAND.company}</>}
        sub="Built with real mobile shop owners. Everything your shop does every day — in one place." />

      <div className="mb-14 grid grid-cols-2 border-y border-stone-300 md:grid-cols-4">
        {stats.map(([, n, l]) => (
          <div key={l} className="border-stone-300 px-2 py-6 md:border-r md:px-6 md:last:border-r-0">
            <div className="text-5xl font-bold tracking-tight text-stone-900">{n}</div>
            <div className="mt-1 text-sm text-stone-500">{l}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Card className="p-6">
          <h3 className="mb-4 text-2xl font-bold">Complete a sale in 3 steps</h3>
          <div className="space-y-3">
            {steps.map(([e, t, d], i) => (
              <button type="button" key={t} onClick={() => setStep(i)}
                className={`flex w-full gap-4 rounded-lg border p-4 text-left transition ${step === i ? 'border-blue-700 bg-stone-50' : 'border-stone-300 hover:bg-stone-50'}`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center text-2xl">{e}</span>
                <span>
                  <span className="block text-xs font-bold tracking-widest text-blue-700">STEP {i + 1}</span>
                  <span className="block font-bold text-stone-900">{t}</span>
                  <span className="block text-sm text-stone-500">{d}</span>
                </span>
              </button>
            ))}
          </div>
        </Card>

        <div className="overflow-hidden rounded-lg border border-stone-300 bg-white">
          <div className="flex items-center justify-between bg-stone-900 px-6 py-4 text-white">
            <div>
              <div className="text-[11px] font-semibold tracking-widest text-stone-400">BILLING PREVIEW</div>
              <div className="font-bold">Mobixa POS Billing</div>
            </div>
            <span className="rounded-md bg-white/10 px-3 py-1 text-xs"># Invoice #20264</span>
          </div>
          <div className="grid gap-4 p-4 md:grid-cols-[1.3fr_1fr]">
            <div className={`rounded-lg border border-stone-200 p-4 transition ${ring(0)}`}>
              <div className="text-[11px] font-semibold tracking-widest text-stone-400">ADD PRODUCT</div>
              <div className="mb-3 font-bold">Invoice builder</div>
              {[['iPhone 13 128GB', 'IMEI 356789123456789', '185,000'], ['Tempered Glass', 'Accessory', '3,500'], ['Fast Charger', 'Accessory', '6,500']].map(([n, s, p]) => (
                <div key={n} className="mb-2 flex items-center justify-between rounded-md bg-stone-50 px-3 py-2.5">
                  <div><div className="text-sm font-semibold">{n}</div><div className="text-[11px] text-stone-400">{s}</div></div>
                  <div className="text-sm font-bold">LKR {p}</div>
                </div>
              ))}
            </div>
            <div className="space-y-4">
              <div className={`rounded-lg border border-stone-200 p-4 text-sm transition ${ring(1)}`}>
                <div className="mb-2 font-bold">Auto total</div>
                {[['Subtotal', '195,000'], ['Discount', '2,500'], ['Tax', '0']].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-1 text-stone-500"><span>{k}</span><span>LKR {v}</span></div>
                ))}
                <div className="mt-2 flex justify-between border-t pt-2 font-bold"><span>Payable</span><span className="text-lg text-blue-700">LKR 192,500</span></div>
              </div>
              <div className={`rounded-lg border border-stone-200 p-4 text-sm transition ${ring(2)}`}>
                <div className="mb-2 font-bold">Done</div>
                <div className="mb-2 rounded-md bg-emerald-50 px-3 py-2 text-emerald-700">Payment received and receipt sent</div>
                <div className="flex justify-between py-1 text-stone-500"><span>Cash</span><span>LKR 100,000</span></div>
                <div className="flex justify-between py-1 text-stone-500"><span>Card</span><span>LKR 92,500</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const roles = useSection('roles', ROLES);
  const [roleId, setRoleId] = useState(roles[0]?.id);
  const [device, setDevice] = useState('pc');
  const role = roles.find((r) => r.id === roleId) ?? roles[0];
  if (!role) return null;

  return (
    <section data-section="features" className="border-y border-stone-300 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle id="features" kicker="Features by user role" title="Every user gets their own screen"
          sub="Pick a role to see what they can do — step by step, with real screenshots on PC, tablet and mobile." />

        <div className="sticky top-16 z-30 -mx-4 mb-10 overflow-x-auto bg-white/80 px-4 py-3 backdrop-blur lg:static lg:bg-transparent lg:backdrop-blur-none">
          <div className="mx-auto flex w-max gap-2">
            {roles.map((r) => (
              <button type="button" key={r.id} onClick={() => setRoleId(r.id)}
                className={`whitespace-nowrap rounded-md px-5 py-2.5 text-sm font-semibold transition ${roleId === r.id ? 'bg-stone-900 text-white' : 'border border-stone-300 bg-white text-stone-700 hover:border-stone-900'}`}>
                {r.emoji} {r.name}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-8 max-w-2xl text-xl font-semibold text-stone-800">{role.intro}</p>

        <div className="mb-8 flex gap-2">
          {[['pc', 'PC'], ['tab', 'Tablet'], ['mobile', 'Mobile']].map(([d, l]) => (
            <button type="button" key={d} onClick={() => setDevice(d)}
              className={`rounded-md px-4 py-2 text-sm font-semibold ${device === d ? 'bg-blue-700 text-white' : 'border border-stone-300 bg-white text-stone-600'}`}>
              {l}
            </button>
          ))}
        </div>

        <div className="space-y-10">
          {role.modules.map((m, idx) => {
            const label = `${role.name} — ${m.title}`;
            return (
              <Card key={m.shot} className="grid items-center gap-8 p-6 md:p-10 lg:grid-cols-2">
                <div className={idx % 2 ? 'lg:order-2' : ''}>
                  <div className="mb-3 text-3xl">{m.emoji}</div>
                  <h3 className="text-2xl font-bold">{m.title}</h3>
                  <p className="mt-2 text-stone-600">{m.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {m.subtopics.map((s) => (
                      <span key={s} className="rounded-md border border-stone-300 px-2.5 py-1 text-xs font-medium text-stone-700">{s}</span>
                    ))}
                  </div>
                  <div className="mt-6 space-y-3">
                    <div className="text-xs font-bold uppercase tracking-widest text-stone-400">How to use</div>
                    {m.steps.map((s, i) => (
                      <div key={s} className="flex items-start gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-700 text-sm font-bold text-white">{i + 1}</span>
                        <span className="pt-0.5 text-stone-700">{s}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={idx % 2 ? 'lg:order-1' : ''}>
                  {device === 'pc' && <Laptop shot={m.shot} label={`${label} (PC)`} />}
                  {device === 'tab' && <Tablet shot={m.shot} label={`${label} (Tablet)`} />}
                  {device === 'mobile' && <Phone shot={m.shot} label={`${label} (Mobile)`} />}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Videos() {
  const added = useKind('video');
  const videos = added.length ? added : VIDEOS;
  return (
    <section data-section="videos" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <SectionTitle id="videos" kicker="Feature videos" title="Watch it work — one feature at a time" />
      <div className="space-y-10">
        {videos.map((v, idx) => (
          <Card key={v.id ?? v.title} className="grid items-center gap-8 overflow-hidden p-6 md:p-8 lg:grid-cols-[1.4fr_1fr]">
            <div className={`overflow-hidden rounded-lg ${idx % 2 ? 'lg:order-2' : ''}`}>
              <Video file={v.file} youtube={v.youtube} label={v.title} />
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest text-blue-700">VIDEO {idx + 1}</span>
              <h3 className="mt-1 text-2xl font-bold">{v.title}</h3>
              <div className="mt-5 space-y-3">
                {v.steps.map((s, i) => (
                  <div key={s} className="flex items-start gap-3 rounded-md bg-stone-50 p-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-700 text-sm font-bold text-white">{i + 1}</span>
                    <span className="pt-0.5 text-stone-700">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  const plans = useSection('plans', PLANS);
  const compare = useSection('compare', COMPARE);
  const [cur, setCur] = useState('lkr');
  const price = (p) => (p[cur] == null ? 'Custom' : cur === 'lkr' ? `LKR ${p.lkr.toLocaleString()}` : `${p.usd} USDT`);

  return (
    <section data-section="pricing" className="bg-stone-900 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div id="pricing" className="mb-12 scroll-mt-24 border-t-2 border-white pt-4">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-blue-300">Pricing</span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">Simple plans for every shop</h2>
          <div className="mt-6 inline-flex rounded-md border border-white/20 p-1">
            {[['lkr', 'LKR'], ['usd', 'USDT']].map(([c, l]) => (
              <button type="button" key={c} onClick={() => setCur(c)}
                className={`rounded px-5 py-2 text-sm font-semibold ${cur === c ? 'bg-white text-stone-900' : 'text-white/70'}`}>{l}</button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <div key={p.id} className={`relative flex flex-col rounded-lg p-7 ${p.popular ? 'bg-white text-stone-900' : 'ring-1 ring-white/20'}`}>
              {p.popular && <span className="absolute right-5 top-5 font-mono text-[11px] uppercase tracking-widest text-blue-700">Most popular</span>}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className={`text-sm ${p.popular ? 'text-stone-500' : 'text-white/60'}`}>{p.for}</p>
              <div className="mt-5 text-3xl font-bold tracking-tight">{price(p)}</div>
              {p[cur] != null && <div className={`text-sm ${p.popular ? 'text-stone-500' : 'text-white/60'}`}>per month</div>}
              <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                {p.features.map((f) => <li key={f} className="flex gap-2"><span className={p.popular ? 'text-blue-700' : 'text-blue-300'}>✓</span>{f}</li>)}
              </ul>
              <a href="#contact" className={`mt-7 rounded-md py-3 text-center font-semibold ${p.popular ? 'bg-blue-700 text-white hover:bg-blue-800' : 'border border-white/25 hover:bg-white/10'}`}>
                {p[cur] == null ? 'Contact sales' : 'Start free trial'}
              </a>
            </div>
          ))}
        </div>

        <h3 className="mb-6 mt-20 text-3xl font-bold tracking-tight">Compare plans</h3>
        <div className="overflow-x-auto rounded-lg ring-1 ring-white/15">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="bg-white/5">
                <th className="p-4 text-left">Feature</th>
                {plans.map((p) => <th key={p.id} className={`p-4 ${p.popular ? 'text-blue-300' : ''}`}>{p.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {compare.map(([feat, ...vals]) => (
                <tr key={feat} className="border-t border-white/10">
                  <td className="p-4 text-white/80">{feat}</td>
                  {vals.map((v, i) => (
                    <td key={i} className="p-4 text-center">
                      {v === true ? <span className="text-blue-300">✓</span> : v === false ? <span className="text-white/25">—</span> : <span className="font-semibold">{v}</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Feedback() {
  const addedT = useKind('testimonial');
  const addedV = useKind('voice');
  const testimonials = addedT.length ? addedT : TESTIMONIALS;
  const voices = addedV.length ? addedV : VOICE_VIDEOS;
  return (
    <section data-section="feedback" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <SectionTitle id="feedback" kicker="Client feedback" title="What shop owners say" />
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Card key={i} className="p-7">
            <div className="text-amber-400">{'★'.repeat(t.rating)}</div>
            <p className="mt-4 text-stone-700">“{t.text}”</p>
            <div className="mt-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-200 font-bold text-stone-700">{t.name[0]}</span>
              <div><div className="font-bold">{t.name}</div><div className="text-sm text-stone-500">{t.shop}</div></div>
            </div>
          </Card>
        ))}
      </div>
      <h3 className="mb-6 mt-16 text-3xl font-bold tracking-tight">In their own voice</h3>
      <div className="grid gap-6 md:grid-cols-3">
        {voices.map((v) => (
          <Card key={v.id ?? v.file} className="overflow-hidden">
            <Video file={v.file} youtube={v.youtube} label={`${v.name} — ${v.shop}`} />
            <div className="p-4"><div className="font-bold">{v.name}</div><div className="text-sm text-stone-500">{v.shop}</div></div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function WhyUs() {
  const why = useSection('why', WHY_US);
  return (
    <section className="border-y border-stone-300 bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle kicker="Why choose us" title="Why shops choose Mobixa" />
        <ol className="grid gap-x-16 md:grid-cols-2">
          {why.map(([e, t, d], i) => (
            <li key={t} className="flex gap-5 border-t border-stone-300 py-6">
              <span className="font-mono text-sm text-blue-700">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="text-xl font-bold tracking-tight">{e} {t}</h3>
                <p className="mt-1 text-stone-600">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Gallery() {
  const [filter, setFilter] = useState('all');
  const [zoom, setZoom] = useState(null);
  const added = useKind('gallery');
  const all = added.length
    ? added.map((g) => ({ file: g.id, label: g.title, type: g.galleryType, src: g.imageUrl }))
    : GALLERY.map((g) => ({ ...g, src: `/portfolio/gallery/${g.file}` }));
  const items = all.filter((g) => filter === 'all' || g.type === filter);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);

  return (
    <section data-section="gallery" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <SectionTitle id="gallery" kicker="Gallery" title="The system & the shops using it" />
      <div className="mb-8 flex gap-2">
        {[['all', 'All'], ['system', 'System'], ['shop', 'In shops']].map(([f, l]) => (
          <button type="button" key={f} onClick={() => setFilter(f)}
            className={`rounded-md px-5 py-2 text-sm font-semibold ${filter === f ? 'bg-stone-900 text-white' : 'border border-stone-300 bg-white text-stone-700'}`}>{l}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((g) => (
          <button type="button" key={g.file} onClick={() => setZoom(g)} className="group relative overflow-hidden rounded-lg text-left">
            <Img srcs={g.src} label={g.label} className="aspect-square w-full transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-stone-900/85 px-3 py-2 text-xs font-medium text-white">{g.label}</span>
          </button>
        ))}
      </div>
      {zoom && (
        <div role="dialog" aria-label={zoom.label} onClick={() => setZoom(null)} className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4">
          <div className="max-h-full max-w-5xl overflow-hidden rounded-lg bg-white">
            <Img srcs={zoom.src} label={zoom.label} className="max-h-[80vh] w-full object-contain" />
            <div className="p-3 text-center font-semibold">{zoom.label}</div>
          </div>
        </div>
      )}
    </section>
  );
}

function Stack() {
  const stack = useSection('stack', STACK);
  return (
    <section data-section="stack" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle id="stack" kicker="Tech stack" title="Modern, fast and reliable" sub="Hosted on trusted cloud servers with daily backups." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stack.map((s) => (
            <Card key={s.group} className="p-6">
              <h3 className="mb-4 font-bold text-stone-900">{s.group}</h3>
              <div className="grid grid-cols-2 gap-3">
                {s.items.map(([e, n]) => (
                  <div key={n} className="flex flex-col items-center gap-1 rounded-lg bg-stone-50 p-4 text-center">
                    <span className="text-2xl">{e}</span>
                    <span className="text-xs font-semibold text-stone-700">{n}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const BRAND = useBrand();
  const about = useSection('about', RAXWO);
  const websites = about.websites.map((w, i) => ({ images: RAXWO.websites[i]?.images ?? [], ...w }));
  return (
    <section data-section="about" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <SectionTitle id="about" kicker="About us" title={`About ${BRAND.company}`} sub={about.about} />
      <div className="mb-14 grid gap-5 md:grid-cols-3">
        {about.values.map(([, t, d], i) => (
          <div key={t} className="border-t border-stone-300 pt-5">
            <div className="font-mono text-xs text-blue-700">{String(i + 1).padStart(2, '0')}</div>
            <h3 className="mt-2 text-xl font-bold tracking-tight">{t}</h3>
            <p className="mt-1 text-stone-600">{d}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        {websites.map((w) => (
          <Card key={w.name} className="p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold">{w.name}</h3>
              {w.url && <a href={w.url} target="_blank" rel="noreferrer" className="rounded-md bg-blue-700 px-4 py-1.5 text-sm font-bold text-white">Visit ↗</a>}
            </div>
            <div className="overflow-hidden rounded-md border border-stone-200">
              <div className="flex gap-1.5 bg-stone-100 px-3 py-2"><span className="h-2.5 w-2.5 rounded-full bg-stone-300" /><span className="h-2.5 w-2.5 rounded-full bg-stone-300" /><span className="h-2.5 w-2.5 rounded-full bg-stone-300" /></div>
              <Img srcs={`/portfolio/raxwo/${w.images[0]}`} label={`${w.name} — home`} className="aspect-[16/9] w-full" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {w.images.slice(1).map((img) => (
                <Img key={img} srcs={`/portfolio/raxwo/${img}`} label={w.name} className="aspect-[16/10] w-full rounded-md border border-stone-200" />
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const BRAND = useBrand();
  const plans = useSection('plans', PLANS);
  const [sent, setSent] = useState(false);

  // shortcut: no backend inbox — the form opens WhatsApp with the message filled in. Add an API route if leads must be stored.
  const submit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const text = `Hi Mobixa 👋\nName: ${f.name}\nShop: ${f.shop}\nPhone: ${f.phone}\nEmail: ${f.email || '-'}\nPlan: ${f.plan}\n\n${f.message}`;
    window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setSent(true);
  };

  const input = 'w-full rounded-md border border-stone-200 bg-stone-50 px-4 py-3 outline-none focus:border-blue-500 focus:bg-white';
  return (
    <section data-section="contact" className="border-t border-stone-300 py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-[1fr_1.4fr] lg:px-8">
        <div id="contact" className="scroll-mt-24">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-blue-700">Contact us</span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">Book your free demo</h2>
          <p className="mt-3 text-stone-600">Tell us about your shop. We will show you Mobixa live and set it up for you.</p>
          <div className="mt-8 space-y-3">
            {[['💬', 'WhatsApp', BRAND.phone, `https://wa.me/${BRAND.whatsapp}`], ['✉️', 'Email', BRAND.email, `mailto:${BRAND.email}`], ['📍', 'Location', BRAND.address, null]].map(([e, k, v, href]) => (
              <Card key={k} className="flex items-center gap-4 p-4">
                <span className="flex h-11 w-11 items-center justify-center text-2xl">{e}</span>
                <div><div className="text-xs text-stone-400">{k}</div>{href ? <a href={href} className="font-semibold hover:text-blue-700">{v}</a> : <div className="font-semibold">{v}</div>}</div>
              </Card>
            ))}
          </div>
        </div>
        <Card className="p-6 md:p-8">
          {sent ? (
            <div className="py-16 text-center">
              <h3 className="text-3xl font-bold tracking-tight">Thank you</h3>
              <p className="mt-2 text-stone-500">Send the WhatsApp message that just opened and our team will reply soon.</p>
              <button type="button" onClick={() => setSent(false)} className="mt-6 font-semibold text-blue-700">Send another →</button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">Your name *<input name="name" required maxLength={80} className={`mt-1 ${input}`} /></label>
              <label className="text-sm font-semibold">Shop name *<input name="shop" required maxLength={80} className={`mt-1 ${input}`} /></label>
              <label className="text-sm font-semibold">Phone *<input name="phone" type="tel" required pattern="[0-9+\s\-]{9,15}" title="Phone number, e.g. 0771234567" className={`mt-1 ${input}`} /></label>
              <label className="text-sm font-semibold">Email<input name="email" type="email" maxLength={120} className={`mt-1 ${input}`} /></label>
              <label className="text-sm font-semibold sm:col-span-2">Interested plan
                <select name="plan" className={`mt-1 ${input}`}>{plans.map((p) => <option key={p.id}>{p.name}</option>)}<option>Not sure yet</option></select>
              </label>
              <label className="text-sm font-semibold sm:col-span-2">Message *<textarea name="message" required rows={4} maxLength={1000} className={`mt-1 ${input}`} /></label>
              <button className="rounded-md bg-stone-900 py-3.5 font-semibold text-white hover:bg-blue-700 sm:col-span-2">Send message</button>
            </form>
          )}
        </Card>
      </div>
    </section>
  );
}

function Footer() {
  const BRAND = useBrand();
  const roles = useSection('roles', ROLES);
  return (
    <footer className="bg-stone-950 text-stone-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <img src={BRAND.icon} alt="" className="h-9 w-9 rounded-lg bg-white object-contain" />
            <span className="text-xl font-bold text-white">Mobi<span className="text-blue-500">xa</span></span>
          </div>
          <p className="mt-3 text-sm">{BRAND.tagline}</p>
          <p className="mt-2 text-sm">A product of {BRAND.company}</p>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-white">Explore</h4>
          <ul className="grid grid-cols-2 gap-2 text-sm">{NAV.map(([id, l]) => <li key={id}><a href={`#${id}`} className="hover:text-white">{l}</a></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-white">For roles</h4>
          <ul className="space-y-2 text-sm">{roles.map((r) => <li key={r.id}>{r.name}</li>)}</ul>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-white">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li><a href={`https://wa.me/${BRAND.whatsapp}`} className="hover:text-white">{BRAND.phone}</a></li>
            <li><a href={`mailto:${BRAND.email}`} className="hover:text-white">{BRAND.email}</a></li>
            <li>{BRAND.address}</li>
          </ul>
        </div>
      </div>
      <div className="flex items-center justify-center gap-3 border-t border-white/10 py-5 text-xs">
        <span>© {new Date().getFullYear()} {BRAND.company}. All rights reserved.</span>
        <a href="/admin/login" aria-label="Login" title="Login" className="text-stone-500 hover:text-white">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
        </a>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  return (
    // The site defaults to a dark theme; this page is light-only, so force light form controls/scrollbars.
    <PortfolioProvider>
    <div className="mobixa-page bg-[#f6f4ef] text-stone-900" style={{ colorScheme: 'light' }}>
      <Header />
      <Hero />
      <Clients />
      <Overview />
      <Features />
      <Videos />
      <Pricing />
      <Feedback />
      <WhyUs />
      <Gallery />
      <Stack />
      <About />
      <Contact />
      <Footer />
    </div>
    </PortfolioProvider>
  );
}
