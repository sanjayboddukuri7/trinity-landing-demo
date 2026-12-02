import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { Bell, Check, Flame, MapPin, Mic, Sparkles, Trophy, Zap } from 'lucide-react';
import type { Model } from './models/types';
import { Countdown, LeadForm } from './Template';
import { HeroVisual } from './visuals';
import { useCountdown, useLeadCount } from './shared';
import { CountUp, reducedMotion } from './trinity/kit';

/* Each landing page gets its own hero. */

const ease = [0.16, 1, 0.3, 1] as const;
const rm = () => reducedMotion();

export function Hero({ model }: { model: Model }) {
  if (model.slug === 'app-launch') return <AppHero m={model} />;
  if (model.slug === 'coaching') return <CoachHero m={model} />;
  if (model.slug === 'real-estate') return <EstateHero m={model} />;
  if (model.slug === 'festival-sale') return <SaleHero m={model} />;
  return <EventHero m={model} />;
}

function Words({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.06em]" aria-hidden>
          <motion.span className="inline-block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.05 * i, ease }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </span>
  );
}

function Proof({ m, dark = false }: { m: Model; dark?: boolean }) {
  const count = useLeadCount(m.slug, m.form.proofBase);
  return (
    <p className={'mt-5 text-sm ' + (dark ? 'text-white/70' : 'text-ink-muted')}>
      <b className={dark ? 'text-white' : 'text-ink'}>{count.toLocaleString('en-IN')}</b> {m.form.proofText}
    </p>
  );
}

/* ------------------------------------------------------------------ app launch */

function AppHero({ m }: { m: Model }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const rot = useTransform(scrollYProgress, [0, 0.6], [rm() ? 0 : 24, 0]);
  const y = useTransform(scrollYProgress, [0, 0.6], [rm() ? 0 : 60, 0]);
  const chips = [['Read 10 pages', 'left-[2%] top-[18%]'], ['No phone after 10 pm', 'right-[0%] top-[30%]'], ['Drink 3 L water', 'left-[6%] bottom-[22%]'], ['23-day streak 🔥', 'right-[6%] bottom-[12%]']];
  return (
    <section ref={ref} className="relative overflow-hidden bg-[radial-gradient(80%_60%_at_50%_0%,rgb(var(--brand-soft)),transparent_70%)]">
      <div className="wrap pt-14 sm:pt-20 text-center">
        <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="eyebrow"><Sparkles className="w-3.5 h-3.5" /> {m.hero.badge}</motion.span>
        <h1 className="mt-6 font-display text-[46px] sm:text-[86px] leading-[0.95] font-bold tracking-[-0.04em] max-w-4xl mx-auto"><Words text={`${m.hero.title} ${m.hero.highlight}`} /></h1>
        <p className="mt-6 text-lg text-ink-soft max-w-xl mx-auto">{m.hero.text}</p>
        <div className="mt-8 max-w-lg mx-auto text-left"><LeadForm model={m} id="lead" /></div>
        {m.countdown && <div className="mt-6 flex justify-center"><Countdown model={m} /></div>}
        <Proof m={m} />
      </div>
      <div className="relative wrap mt-10 h-[460px] sm:h-[520px]" style={{ perspective: 1200 }}>
        <motion.div style={{ rotateX: rot, y }} className="mx-auto w-fit origin-bottom"><HeroVisual kind="phone" /></motion.div>
        {chips.map(([t, pos], i) => (
          <motion.span key={t} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1, y: rm() ? 0 : [0, -8, 0] }} transition={{ delay: 0.8 + i * 0.15, y: { duration: 3 + i, repeat: Infinity, ease: 'easeInOut' } }}
            className={'absolute hidden sm:inline-flex items-center gap-2 rounded-full bg-white border border-line shadow-soft px-4 py-2 text-sm font-semibold ' + pos}>
            <span className="w-5 h-5 rounded-full bg-accent grid place-items-center"><Check className="w-3 h-3 text-accent-ink" /></span>{t}
          </motion.span>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ coaching */

function CoachHero({ m }: { m: Model }) {
  const chat = [
    { me: false, t: 'Tell me about your day, Ravi.' },
    { me: true, t: 'I am went to office and…' },
    { me: false, t: 'Almost! "I went to the office." 👍' },
    { me: true, t: 'I went to the office and gave a presentation.' },
    { me: false, t: 'Perfect. That was clear and confident! 🎉' },
  ];
  const [n, setN] = useState(rm() ? chat.length : 0);
  useEffect(() => { if (rm()) return; const t = setInterval(() => setN(x => (x >= chat.length + 2 ? 0 : x + 1)), 1300); return () => clearInterval(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <section className="relative overflow-hidden">
      <div className="wrap pt-12 sm:pt-16 pb-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="eyebrow">{m.hero.badge}</motion.span>
          <h1 className="mt-5 font-display text-[44px] sm:text-[72px] leading-[1] font-semibold tracking-tight">
            <Words text={m.hero.title} /> <span className="italic text-brand"><Words text={m.hero.highlight} /></span>
          </h1>
          <p className="mt-5 text-lg text-ink-soft max-w-xl">{m.hero.text}</p>
          <div className="mt-8 space-y-5"><LeadForm model={m} id="lead" />{m.countdown && <Countdown model={m} />}</div>
          <Proof m={m} />
        </div>
        <div className="relative">
          <div className="absolute -inset-6 bg-brand/15 blur-3xl rounded-full" aria-hidden />
          <div className="relative rounded-[32px] bg-white border border-line shadow-soft p-5 sm:p-6">
            <div className="flex items-center gap-3 pb-4 border-b border-line">
              <span className="w-10 h-10 rounded-full bg-brand text-white grid place-items-center"><Mic className="w-5 h-5" /></span>
              <div><div className="font-semibold">Live class · Day 12</div><div className="text-xs text-ink-muted flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> 8 students speaking</div></div>
            </div>
            <div className="mt-4 space-y-3 min-h-[280px]" aria-live="polite">
              {chat.slice(0, Math.min(n, chat.length)).map((c, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 12, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} className={'flex ' + (c.me ? 'justify-end' : '')}>
                  <span className={'max-w-[80%] rounded-2xl px-4 py-2.5 text-[15px] ' + (c.me ? 'bg-brand text-white rounded-br-md' : 'bg-paper text-ink rounded-bl-md')}>{c.t}</span>
                </motion.div>
              ))}
              {n < chat.length && <div className="flex gap-1 px-2" aria-hidden>{[0, 1, 2].map(k => <motion.span key={k} className="w-2 h-2 rounded-full bg-ink-muted" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: k * 0.15 }} />)}</div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ real estate */

const estateImg = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

function EstateHero({ m }: { m: Model }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, rm() ? 1.05 : 1.25]);
  return (
    <section ref={ref} className="relative min-h-[92vh] overflow-hidden text-white">
      <motion.img style={{ scale }} src={estateImg('1757524492552-d47a66a2b63e', 2000)} alt="Apartment towers at dusk" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
      <div className="relative wrap pt-16 pb-16 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-end min-h-[92vh]">
        <div>
          <span className="inline-flex items-center gap-2 text-sm"><MapPin className="w-4 h-4" /> {m.hero.badge}</span>
          <h1 className="mt-5 font-display text-[46px] sm:text-[82px] leading-[0.98]"><Words text={`${m.hero.title} ${m.hero.highlight}`} /></h1>
          <p className="mt-5 text-lg text-white/80 max-w-xl">{m.hero.text}</p>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg border-t border-white/25 pt-6">
            {m.stats.map(s => <div key={s.label}><div className="font-display text-3xl sm:text-4xl">{s.value}</div><div className="text-xs text-white/70 mt-1">{s.label}</div></div>)}
          </div>
          <a href="https://unsplash.com/@vettexan?utm_source=trinity_landing_prototype&utm_medium=referral" target="_blank" rel="noreferrer" className="mt-6 inline-block text-[11px] text-white/50">Photo: @vettexan / Unsplash</a>
        </div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9, ease }} className="rounded-[28px] bg-white text-ink p-6 sm:p-8 shadow-2xl">
          <div className="font-display text-2xl">Book a free site visit</div>
          <p className="mt-1 text-sm text-ink-muted">Pickup and drop from anywhere in the city.</p>
          <div className="mt-5"><LeadForm model={m} id="lead" /></div>
          {m.countdown && <div className="mt-5"><Countdown model={m} /></div>}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ festival sale */

function SaleHero({ m }: { m: Model }) {
  const ribbon = Array.from({ length: 8 }, () => 'UP TO 50% OFF ✦ FREE DELIVERY ✦ ');
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <div className="absolute inset-x-[-10%] top-10 -rotate-6 bg-accent text-accent-ink py-3 font-display font-black text-xl whitespace-nowrap" aria-hidden>
        <div className="flex w-max marquee">{[0, 1].map(k => <span key={k}>{ribbon.join('')}</span>)}</div>
      </div>
      <div className="absolute inset-x-[-10%] bottom-10 rotate-3 bg-ink text-white py-3 font-display font-black text-xl whitespace-nowrap" aria-hidden>
        <div className="flex w-max marquee" style={{ animationDirection: 'reverse' }}>{[0, 1].map(k => <span key={k}>{ribbon.join('')}</span>)}</div>
      </div>
      <div className="relative wrap pt-32 pb-36 grid lg:grid-cols-[1fr_auto] gap-10 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold"><Flame className="w-4 h-4" /> {m.hero.badge}</span>
          <h1 className="mt-5 font-display font-black uppercase text-[48px] sm:text-[84px] leading-[0.9] tracking-tight"><Words text={m.hero.title} /><br /><span className="text-accent"><Words text={m.hero.highlight} /></span></h1>
          <p className="mt-5 text-lg text-white/85 max-w-xl">{m.hero.text}</p>
          <div className="mt-8 max-w-lg rounded-3xl bg-white p-4 text-ink"><LeadForm model={m} id="lead" /></div>
          {m.countdown && <div className="mt-6 [&_span]:!text-white/80"><Countdown model={m} /></div>}
        </div>
        <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 90, damping: 12, delay: 0.3 }}
          className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-accent text-accent-ink grid place-items-center text-center shadow-2xl mx-auto">
          <motion.div className="absolute inset-3 rounded-full border-2 border-dashed border-accent-ink/40" animate={{ rotate: rm() ? 0 : 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} />
          <div><div className="font-display font-black text-[96px] sm:text-[120px] leading-none"><CountUp to={50} suffix="%" /></div><div className="font-display font-black text-2xl -mt-2">OFF</div></div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ event */

function EventHero({ m }: { m: Model }) {
  const c = useCountdown(m.slug, m.countdown?.days ?? 12);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 15 });
  const sry = useSpring(ry, { stiffness: 150, damping: 15 });
  return (
    <section className="relative overflow-hidden bg-[#07070C] text-white"
      onPointerMove={e => { if (rm()) return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 20); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 20); }}>
      <div className="absolute inset-0 [background-image:linear-gradient(rgb(var(--brand)/0.15)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--brand)/0.15)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" aria-hidden />
      <div className="relative wrap pt-14 sm:pt-20 pb-20 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-sm"><Zap className="w-4 h-4 text-accent" /> {m.hero.badge}</span>
        <h1 className="mt-6 font-display font-bold text-[44px] sm:text-[80px] leading-[0.95] tracking-tight"><Words text={m.hero.title} /> <span className="text-accent"><Words text={m.hero.highlight} /></span></h1>
        <div className="mt-10 flex justify-center gap-3 sm:gap-6">
          {[[c.days, 'Days'], [c.hours, 'Hours'], [c.mins, 'Mins'], [c.secs, 'Secs']].map(([v, l]) => (
            <div key={l as string} className="w-[72px] sm:w-[120px]">
              <div className="rounded-2xl border border-white/15 bg-white/5 py-3 sm:py-5 font-display font-bold text-4xl sm:text-7xl tabular-nums overflow-hidden">
                <motion.div key={v as number} initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{String(v).padStart(2, '0')}</motion.div>
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-white/50">{l as string}</div>
            </div>
          ))}
        </div>
        <div className="mt-14 grid lg:grid-cols-2 gap-10 items-center text-left">
          <div>
            <p className="text-lg text-white/75">{m.hero.text}</p>
            <div className="mt-6 rounded-3xl bg-white p-4 text-ink"><LeadForm model={m} id="lead" /></div>
            <Proof m={m} dark />
          </div>
          <div className="[perspective:1000px]">
            <motion.div style={{ rotateX: srx, rotateY: sry }} className="w-fit mx-auto"><HeroVisual kind="ticket" /></motion.div>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap justify-center gap-3 text-sm text-white/70">
          {[[Trophy, '₹2 lakh in prizes'], [Bell, '24-hour hackathon'], [Zap, 'Robo wars'], [Sparkles, 'Pro night']].map(([I, t]) => { const Ic = I as typeof Trophy; return <span key={t as string} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2"><Ic className="w-4 h-4 text-accent" />{t as string}</span>; })}
        </div>
      </div>
    </section>
  );
}
