import { useEffect, useState } from 'react';
import {
  BRAND, NAV, STATS, CLIENTS, ROLES, VIDEOS, PLANS, COMPARE, TESTIMONIALS,
  VOICE_VIDEOS, WHY_US, GALLERY, STACK, RAXWO,
} from './portfolioData';

/* ---------- small building blocks ---------- */

function Placeholder({ label, className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-1 bg-gradient-to-br from-blue-50 via-white to-indigo-100 text-center text-slate-400 ${className}`}>
      <span className="text-2xl">🖼️</span>
      <span className="px-2 text-[11px] font-semibold">{label}</span>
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
  if (failed || !file) return <Placeholder label={`🎬 ${label}`} className={`w-full aspect-video ${className}`} />;
  return <video className={`w-full aspect-video bg-black ${className}`} src={`/portfolio/videos/${file}`} controls preload="metadata" onError={() => setFailed(true)} />;
}

const shotSrcs = (shot, device) => [`/portfolio/screens/${shot}-${device}.png`, `/portfolio/screens/${shot}.png`];

function Laptop({ shot, label }) {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="rounded-t-2xl border-[10px] border-b-[14px] border-slate-900 bg-slate-900 shadow-2xl">
        <Img key={shot + 'pc'} srcs={shotSrcs(shot, 'pc')} label={label} className="block aspect-[16/10] w-full rounded-md" />
      </div>
      <div className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400" />
    </div>
  );
}

function Tablet({ shot, label }) {
  return (
    <div className="mx-auto w-full max-w-md rounded-[1.75rem] border-[12px] border-slate-900 bg-slate-900 shadow-2xl">
      <Img key={shot + 'tab'} srcs={shotSrcs(shot, 'tab')} label={label} className="block aspect-[4/3] w-full rounded-lg" />
    </div>
  );
}

function Phone({ shot, label, className = 'w-52' }) {
  return (
    <div className={`relative mx-auto rounded-[2.2rem] border-[9px] border-slate-900 bg-slate-900 shadow-2xl ${className}`}>
      <div className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-slate-900" />
      <Img key={shot + 'mobile'} srcs={shotSrcs(shot, 'mobile')} label={label} className="block aspect-[9/19] w-full rounded-[1.6rem]" />
    </div>
  );
}

function SectionTitle({ id, emoji, kicker, title, sub }) {
  return (
    <div id={id} className="mx-auto mb-10 max-w-2xl scroll-mt-24 text-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-600">
        {emoji} {kicker}
      </span>
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-slate-500">{sub}</p>}
    </div>
  );
}

const Card = ({ className = '', children }) => (
  <div className={`rounded-3xl border border-slate-200/70 bg-white shadow-sm ${className}`}>{children}</div>
);

/* ---------- header ---------- */

function Header() {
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
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <a href="#top" className="flex items-center gap-2">
          <img src={BRAND.icon} alt="Mobixa" className="h-9 w-9 rounded-lg object-contain" />
          <span className="text-xl font-black tracking-tight text-slate-900">Mobi<span className="text-blue-600">xa</span></span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${active === id ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className="hidden rounded-full bg-blue-600 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700 sm:inline-block">
            Free Demo →
          </a>
          <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-lg p-2 text-2xl lg:hidden">
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
      {open && (
        <nav className="grid grid-cols-2 gap-2 border-t border-slate-200 bg-white p-4 lg:hidden">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold ${active === id ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-700'}`}>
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
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-blue-400/20 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <img src={BRAND.logo} alt="Mobixa — Mobile Shop ERP" className="mb-6 h-28 w-auto rounded-2xl bg-white object-contain p-2 shadow-sm" />
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-700">
            🏢 A product of <b>{BRAND.company}</b>
          </span>
          <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-6xl">
            The all-in-one <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">Mobile Shop ERP</span> 📱
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600">
            POS billing, IMEI stock, repairs, warranty, HR, online shop and AI reports — one simple cloud system for PC, tablet and mobile.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-full bg-blue-600 px-7 py-3.5 font-bold text-white shadow-xl shadow-blue-600/30 hover:bg-blue-700">🚀 Get a Free Demo</a>
            <a href="#features" className="rounded-full border border-slate-300 bg-white px-7 py-3.5 font-bold text-slate-800 hover:border-blue-400">✨ See Features</a>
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
  const row = [...CLIENTS, ...CLIENTS];
  return (
    <section data-section="customers" className="border-y border-slate-200 bg-white py-10">
      <div id="customers" className="scroll-mt-24 text-center text-sm font-bold uppercase tracking-widest text-slate-400">🤝 Trusted by mobile shops across Sri Lanka</div>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
          {row.map((c, i) => (
            <div key={i} className="flex h-20 w-44 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
              <Img srcs={`/portfolio/clients/${c.logo}`} label={c.name} className="h-full w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Overview() {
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
  const ring = (n) => (step === n ? 'ring-2 ring-blue-500 shadow-lg shadow-blue-500/20' : '');

  return (
    <section data-section="overview" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <SectionTitle id="overview" emoji="🔍" kicker="Overview" title={<>Mobixa by {BRAND.company}</>}
        sub="Built with real mobile shop owners. Everything your shop does every day — in one place." />

      <div className="mb-14 grid grid-cols-2 gap-4 md:grid-cols-4">
        {STATS.map(([e, n, l]) => (
          <Card key={l} className="p-6 text-center">
            <div className="text-3xl">{e}</div>
            <div className="mt-2 text-3xl font-black text-blue-600">{n}</div>
            <div className="text-sm text-slate-500">{l}</div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <Card className="p-6">
          <h3 className="mb-4 text-xl font-bold">⚡ 3 Steps to Complete a Sale</h3>
          <div className="space-y-3">
            {steps.map(([e, t, d], i) => (
              <button type="button" key={t} onClick={() => setStep(i)}
                className={`flex w-full gap-4 rounded-2xl border p-4 text-left transition ${step === i ? 'border-blue-300 bg-blue-50' : 'border-slate-200 hover:bg-slate-50'}`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">{e}</span>
                <span>
                  <span className="block text-xs font-bold tracking-widest text-blue-600">STEP {i + 1}</span>
                  <span className="block font-bold text-slate-900">{t}</span>
                  <span className="block text-sm text-slate-500">{d}</span>
                </span>
              </button>
            ))}
          </div>
        </Card>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between bg-slate-900 px-6 py-4 text-white">
            <div>
              <div className="text-[11px] font-semibold tracking-widest text-slate-400">BILLING PREVIEW</div>
              <div className="font-bold">Mobixa POS Billing</div>
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs"># Invoice #20264</span>
          </div>
          <div className="grid gap-4 p-4 md:grid-cols-[1.3fr_1fr]">
            <div className={`rounded-2xl border border-slate-200 p-4 transition ${ring(0)}`}>
              <div className="text-[11px] font-semibold tracking-widest text-slate-400">ADD PRODUCT</div>
              <div className="mb-3 font-bold">📦 Invoice Builder</div>
              {[['iPhone 13 128GB', 'IMEI 356789123456789', '185,000'], ['Tempered Glass', 'Accessory', '3,500'], ['Fast Charger', 'Accessory', '6,500']].map(([n, s, p]) => (
                <div key={n} className="mb-2 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
                  <div><div className="text-sm font-semibold">{n}</div><div className="text-[11px] text-slate-400">{s}</div></div>
                  <div className="text-sm font-bold">LKR {p}</div>
                </div>
              ))}
            </div>
            <div className="space-y-4">
              <div className={`rounded-2xl border border-slate-200 p-4 text-sm transition ${ring(1)}`}>
                <div className="mb-2 font-bold">🧮 Auto Total</div>
                {[['Subtotal', '195,000'], ['Discount', '2,500'], ['Tax', '0']].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-1 text-slate-500"><span>{k}</span><span>LKR {v}</span></div>
                ))}
                <div className="mt-2 flex justify-between border-t pt-2 font-bold"><span>Payable</span><span className="text-lg text-blue-600">LKR 192,500</span></div>
              </div>
              <div className={`rounded-2xl border border-slate-200 p-4 text-sm transition ${ring(2)}`}>
                <div className="mb-2 font-bold">✅ Done</div>
                <div className="mb-2 rounded-xl bg-emerald-50 px-3 py-2 text-emerald-700">Payment received & receipt sent 🎉</div>
                <div className="flex justify-between py-1 text-slate-500"><span>💵 Cash</span><span>LKR 100,000</span></div>
                <div className="flex justify-between py-1 text-slate-500"><span>💳 Card</span><span>LKR 92,500</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const [roleId, setRoleId] = useState(ROLES[0].id);
  const [device, setDevice] = useState('pc');
  const role = ROLES.find((r) => r.id === roleId);

  return (
    <section data-section="features" className="bg-gradient-to-b from-white to-blue-50/60 py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle id="features" emoji="✨" kicker="Features by user role" title="Every user gets their own screen"
          sub="Pick a role to see what they can do — step by step, with real screenshots on PC, tablet and mobile." />

        <div className="sticky top-16 z-30 -mx-4 mb-10 overflow-x-auto bg-white/80 px-4 py-3 backdrop-blur lg:static lg:bg-transparent lg:backdrop-blur-none">
          <div className="mx-auto flex w-max gap-2">
            {ROLES.map((r) => (
              <button type="button" key={r.id} onClick={() => setRoleId(r.id)}
                className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition ${roleId === r.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-300'}`}>
                {r.emoji} {r.name}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-8 text-center text-lg font-semibold text-slate-700">{role.emoji} {role.intro}</p>

        <div className="mb-8 flex justify-center gap-2">
          {[['pc', '💻 PC'], ['tab', '📟 Tablet'], ['mobile', '📱 Mobile']].map(([d, l]) => (
            <button type="button" key={d} onClick={() => setDevice(d)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold ${device === d ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>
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
                  <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl">{m.emoji}</div>
                  <h3 className="text-2xl font-extrabold">{m.title}</h3>
                  <p className="mt-2 text-slate-600">{m.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {m.subtopics.map((s) => (
                      <span key={s} className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">✔ {s}</span>
                    ))}
                  </div>
                  <div className="mt-6 space-y-3">
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-400">👣 How to use</div>
                    {m.steps.map((s, i) => (
                      <div key={s} className="flex items-start gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">{i + 1}</span>
                        <span className="pt-0.5 text-slate-700">{s}</span>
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
  return (
    <section data-section="videos" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <SectionTitle id="videos" emoji="🎬" kicker="Feature videos" title="Watch it work — one feature at a time" />
      <div className="space-y-10">
        {VIDEOS.map((v, idx) => (
          <Card key={v.title} className="grid items-center gap-8 overflow-hidden p-6 md:p-8 lg:grid-cols-[1.4fr_1fr]">
            <div className={`overflow-hidden rounded-2xl ${idx % 2 ? 'lg:order-2' : ''}`}>
              <Video file={v.file} youtube={v.youtube} label={v.title} />
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest text-blue-600">VIDEO {idx + 1}</span>
              <h3 className="mt-1 text-2xl font-extrabold">{v.emoji} {v.title}</h3>
              <div className="mt-5 space-y-3">
                {v.steps.map((s, i) => (
                  <div key={s} className="flex items-start gap-3 rounded-xl bg-slate-50 p-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">{i + 1}</span>
                    <span className="pt-0.5 text-slate-700">{s}</span>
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
  const [cur, setCur] = useState('lkr');
  const price = (p) => (p[cur] == null ? 'Custom' : cur === 'lkr' ? `LKR ${p.lkr.toLocaleString()}` : `$${p.usd}`);

  return (
    <section data-section="pricing" className="bg-slate-900 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div id="pricing" className="mx-auto mb-10 max-w-2xl scroll-mt-24 text-center">
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-300">💸 Pricing</span>
          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">Simple plans for every shop</h2>
          <div className="mt-6 inline-flex rounded-full bg-white/10 p-1">
            {[['lkr', '🇱🇰 LKR'], ['usd', '🇺🇸 USD']].map(([c, l]) => (
              <button type="button" key={c} onClick={() => setCur(c)}
                className={`rounded-full px-5 py-2 text-sm font-bold ${cur === c ? 'bg-white text-slate-900' : 'text-white/70'}`}>{l}</button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <div key={p.id} className={`relative flex flex-col rounded-3xl p-7 ${p.popular ? 'bg-blue-600 shadow-2xl shadow-blue-600/40 lg:-translate-y-3' : 'bg-white/5 ring-1 ring-white/10'}`}>
              {p.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-slate-900">⭐ MOST POPULAR</span>}
              <div className="text-3xl">{p.emoji}</div>
              <h3 className="mt-2 text-xl font-bold">{p.name}</h3>
              <p className="text-sm text-white/60">{p.for}</p>
              <div className="mt-5 text-3xl font-black">{price(p)}</div>
              {p[cur] != null && <div className="text-sm text-white/60">per month</div>}
              <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                {p.features.map((f) => <li key={f}>✅ {f}</li>)}
              </ul>
              <a href="#contact" className={`mt-7 rounded-full py-3 text-center font-bold ${p.popular ? 'bg-white text-blue-700' : 'bg-white/10 hover:bg-white/20'}`}>
                {p[cur] == null ? '📞 Contact Sales' : '🚀 Start Free Trial'}
              </a>
            </div>
          ))}
        </div>

        <h3 className="mb-6 mt-20 text-center text-2xl font-extrabold">📋 Compare plans</h3>
        <div className="overflow-x-auto rounded-3xl ring-1 ring-white/10">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="bg-white/5">
                <th className="p-4 text-left">Feature</th>
                {PLANS.map((p) => <th key={p.id} className={`p-4 ${p.popular ? 'text-blue-300' : ''}`}>{p.emoji} {p.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(([feat, ...vals]) => (
                <tr key={feat} className="border-t border-white/10">
                  <td className="p-4 text-white/80">{feat}</td>
                  {vals.map((v, i) => (
                    <td key={i} className="p-4 text-center">
                      {v === true ? '✅' : v === false ? <span className="text-white/25">—</span> : <span className="font-semibold">{v}</span>}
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
  return (
    <section data-section="feedback" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <SectionTitle id="feedback" emoji="💬" kicker="Client feedback" title="What shop owners say" />
      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <Card key={i} className="p-7">
            <div className="text-amber-400">{'★'.repeat(t.rating)}</div>
            <p className="mt-4 text-slate-700">“{t.text}”</p>
            <div className="mt-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">{t.name[0]}</span>
              <div><div className="font-bold">{t.name}</div><div className="text-sm text-slate-500">🏪 {t.shop}</div></div>
            </div>
          </Card>
        ))}
      </div>
      <h3 className="mb-6 mt-14 text-center text-xl font-extrabold">🎙️ Hear it from our customers</h3>
      <div className="grid gap-6 md:grid-cols-3">
        {VOICE_VIDEOS.map((v) => (
          <Card key={v.file} className="overflow-hidden">
            <Video file={v.file} youtube={v.youtube} label={`${v.name} — ${v.shop}`} />
            <div className="p-4"><div className="font-bold">{v.name}</div><div className="text-sm text-slate-500">🏪 {v.shop}</div></div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="bg-gradient-to-br from-blue-600 to-indigo-700 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest">🏆 Why choose us</span>
          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">Why shops choose Mobixa</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map(([e, t, d]) => (
            <div key={t} className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/15 transition hover:-translate-y-1 hover:bg-white/15">
              <div className="text-4xl">{e}</div>
              <h3 className="mt-3 text-lg font-bold">{t}</h3>
              <p className="mt-1 text-sm text-white/75">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [filter, setFilter] = useState('all');
  const [zoom, setZoom] = useState(null);
  const items = GALLERY.filter((g) => filter === 'all' || g.type === filter);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e) => e.key === 'Escape' && setZoom(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);

  return (
    <section data-section="gallery" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <SectionTitle id="gallery" emoji="🖼️" kicker="Gallery" title="The system & the shops using it" />
      <div className="mb-8 flex justify-center gap-2">
        {[['all', '🌟 All'], ['system', '💻 System'], ['shop', '🏪 In shops']].map(([f, l]) => (
          <button type="button" key={f} onClick={() => setFilter(f)}
            className={`rounded-full px-5 py-2 text-sm font-bold ${filter === f ? 'bg-blue-600 text-white' : 'border border-slate-200 bg-white text-slate-700'}`}>{l}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((g) => (
          <button type="button" key={g.file} onClick={() => setZoom(g)} className="group relative overflow-hidden rounded-2xl text-left">
            <Img srcs={`/portfolio/gallery/${g.file}`} label={g.label} className="aspect-square w-full transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-xs font-semibold text-white">{g.label}</span>
          </button>
        ))}
      </div>
      {zoom && (
        <div role="dialog" aria-label={zoom.label} onClick={() => setZoom(null)} className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4">
          <div className="max-h-full max-w-5xl overflow-hidden rounded-2xl bg-white">
            <Img srcs={`/portfolio/gallery/${zoom.file}`} label={zoom.label} className="max-h-[80vh] w-full object-contain" />
            <div className="p-3 text-center font-semibold">{zoom.label}</div>
          </div>
        </div>
      )}
    </section>
  );
}

function Stack() {
  return (
    <section data-section="stack" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionTitle id="stack" emoji="🧰" kicker="Tech stack" title="Modern, fast and reliable" sub="Hosted on trusted cloud servers with daily backups." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STACK.map((s) => (
            <Card key={s.group} className="p-6">
              <h3 className="mb-4 font-bold text-slate-900">{s.group}</h3>
              <div className="grid grid-cols-2 gap-3">
                {s.items.map(([e, n]) => (
                  <div key={n} className="flex flex-col items-center gap-1 rounded-2xl bg-slate-50 p-4 text-center">
                    <span className="text-2xl">{e}</span>
                    <span className="text-xs font-semibold text-slate-700">{n}</span>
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
  return (
    <section data-section="about" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <SectionTitle id="about" emoji="🏢" kicker="About us" title={`About ${BRAND.company}`} sub={RAXWO.about} />
      <div className="mb-14 grid gap-5 md:grid-cols-3">
        {RAXWO.values.map(([e, t, d]) => (
          <Card key={t} className="p-6 text-center">
            <div className="text-4xl">{e}</div>
            <h3 className="mt-2 font-bold">{t}</h3>
            <p className="mt-1 text-sm text-slate-500">{d}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        {RAXWO.websites.map((w) => (
          <Card key={w.name} className="p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold">🌐 {w.name}</h3>
              {w.url && <a href={w.url} target="_blank" rel="noreferrer" className="rounded-full bg-blue-600 px-4 py-1.5 text-sm font-bold text-white">Visit ↗</a>}
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <div className="flex gap-1.5 bg-slate-100 px-3 py-2"><span className="h-2.5 w-2.5 rounded-full bg-red-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /></div>
              <Img srcs={`/portfolio/raxwo/${w.images[0]}`} label={`${w.name} — home`} className="aspect-[16/9] w-full" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {w.images.slice(1).map((img) => (
                <Img key={img} srcs={`/portfolio/raxwo/${img}`} label={w.name} className="aspect-[16/10] w-full rounded-xl border border-slate-200" />
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  // shortcut: no backend inbox — the form opens WhatsApp with the message filled in. Add an API route if leads must be stored.
  const submit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const text = `Hi Mobixa 👋\nName: ${f.name}\nShop: ${f.shop}\nPhone: ${f.phone}\nEmail: ${f.email || '-'}\nPlan: ${f.plan}\n\n${f.message}`;
    window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setSent(true);
  };

  const input = 'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-500 focus:bg-white';
  return (
    <section data-section="contact" className="bg-gradient-to-b from-blue-50/60 to-white py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-[1fr_1.4fr] lg:px-8">
        <div id="contact" className="scroll-mt-24">
          <span className="rounded-full bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-600">📞 Contact us</span>
          <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">Book your free demo</h2>
          <p className="mt-3 text-slate-600">Tell us about your shop. We will show you Mobixa live and set it up for you.</p>
          <div className="mt-8 space-y-3">
            {[['💬', 'WhatsApp', BRAND.phone, `https://wa.me/${BRAND.whatsapp}`], ['✉️', 'Email', BRAND.email, `mailto:${BRAND.email}`], ['📍', 'Location', BRAND.address, null]].map(([e, k, v, href]) => (
              <Card key={k} className="flex items-center gap-4 p-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl">{e}</span>
                <div><div className="text-xs text-slate-400">{k}</div>{href ? <a href={href} className="font-semibold hover:text-blue-600">{v}</a> : <div className="font-semibold">{v}</div>}</div>
              </Card>
            ))}
          </div>
        </div>
        <Card className="p-6 md:p-8">
          {sent ? (
            <div className="py-16 text-center">
              <div className="text-6xl">🎉</div>
              <h3 className="mt-4 text-2xl font-bold">Thank you!</h3>
              <p className="mt-2 text-slate-500">Send the WhatsApp message that just opened and our team will reply soon.</p>
              <button type="button" onClick={() => setSent(false)} className="mt-6 font-semibold text-blue-600">Send another →</button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">Your name *<input name="name" required maxLength={80} className={`mt-1 ${input}`} /></label>
              <label className="text-sm font-semibold">Shop name *<input name="shop" required maxLength={80} className={`mt-1 ${input}`} /></label>
              <label className="text-sm font-semibold">Phone *<input name="phone" type="tel" required pattern="[0-9+\s\-]{9,15}" title="Phone number, e.g. 0771234567" className={`mt-1 ${input}`} /></label>
              <label className="text-sm font-semibold">Email<input name="email" type="email" maxLength={120} className={`mt-1 ${input}`} /></label>
              <label className="text-sm font-semibold sm:col-span-2">Interested plan
                <select name="plan" className={`mt-1 ${input}`}>{PLANS.map((p) => <option key={p.id}>{p.name}</option>)}<option>Not sure yet</option></select>
              </label>
              <label className="text-sm font-semibold sm:col-span-2">Message *<textarea name="message" required rows={4} maxLength={1000} className={`mt-1 ${input}`} /></label>
              <button className="rounded-full bg-blue-600 py-3.5 font-bold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700 sm:col-span-2">📨 Send message</button>
            </form>
          )}
        </Card>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <img src={BRAND.icon} alt="" className="h-9 w-9 rounded-lg bg-white object-contain" />
            <span className="text-xl font-black text-white">Mobi<span className="text-blue-500">xa</span></span>
          </div>
          <p className="mt-3 text-sm">{BRAND.tagline}</p>
          <p className="mt-2 text-sm">🏢 A product of {BRAND.company}</p>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-white">Explore</h4>
          <ul className="grid grid-cols-2 gap-2 text-sm">{NAV.map(([id, l]) => <li key={id}><a href={`#${id}`} className="hover:text-white">{l}</a></li>)}</ul>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-white">For roles</h4>
          <ul className="space-y-2 text-sm">{ROLES.map((r) => <li key={r.id}>{r.emoji} {r.name}</li>)}</ul>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-white">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>💬 <a href={`https://wa.me/${BRAND.whatsapp}`} className="hover:text-white">{BRAND.phone}</a></li>
            <li>✉️ <a href={`mailto:${BRAND.email}`} className="hover:text-white">{BRAND.email}</a></li>
            <li>📍 {BRAND.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} {BRAND.company}. All rights reserved.</div>
    </footer>
  );
}

export default function Portfolio() {
  return (
    // The site defaults to a dark theme; this page is light-only, so force light form controls/scrollbars.
    <div className="bg-[#f8fafc] text-slate-900" style={{ colorScheme: 'light' }}>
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
  );
}
