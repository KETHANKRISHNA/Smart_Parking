import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Calendar,
  Camera,
  Check,
  Clock,
  CreditCard,
  Hospital,
  LayoutDashboard,
  MapPin,
  Plane,
  QrCode,
  ScanLine,
  Search,
  ShieldCheck,
  ShoppingBag,
  Train,
  Wallet,
  Zap,
  Accessibility,
  ChevronDown,
  FileText,
  Grid,
} from 'lucide-react';
import { FacilityImage } from '../common/FacilityImage';
import { categoryOf } from '../../utils/categories';
import { Reveal } from './Reveal';

const SectionHead = ({ eyebrow, title, children, tone = 'light', align = 'center' }) => (
  <Reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
    <span className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full ${tone === 'dark' ? 'text-blue-300 bg-blue-500/10 border border-blue-400/20' : 'text-blue-700 bg-blue-50 border border-blue-100'}`}>
      {eyebrow}
    </span>
    <h2 className={`mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight ${tone === 'dark' ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
    {children && <p className={`mt-3 text-base leading-relaxed ${tone === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>{children}</p>}
  </Reveal>
);

/* ------------------------------------------------------------------ destinations */

const DESTINATIONS = [
  { code: 'HOSPITAL', name: 'Hospitals', desc: 'Patient and emergency-access bays beside the entrance', icon: Hospital, photo: 'apollo-hospital', span: 'sm:col-span-2 sm:row-span-2' },
  { code: 'MALL', name: 'Malls', desc: 'Covered, guided parking', icon: ShoppingBag, photo: 'phoenix-mall' },
  { code: 'AIRPORT', name: 'Airports', desc: 'Short and long stay', icon: Plane, photo: 'airport-t2' },
  { code: 'RAILWAY_STATION', name: 'Railway stations', desc: 'Steps from the platforms', icon: Train, photo: 'railway-station' },
  { code: 'IT_PARK', name: 'IT parks', desc: 'Campus and visitor lanes', icon: Building2, photo: 'tech-park' },
  { code: 'TOURIST_SPOT', name: 'Tourist spots', desc: 'Heritage sites and gardens', icon: Camera, photo: 'india-gate' },
];

export const Destinations = ({ countByCategory }) => (
  <section className="py-20 sm:py-28 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHead eyebrow="Where are you headed?" title="Park right where you are going">
        Pick a destination type and see the facilities with free bays right now.
      </SectionHead>

      <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 auto-rows-[190px] sm:auto-rows-[200px] gap-4">
        {DESTINATIONS.map(({ code, name, desc, icon: Icon, photo, span = '' }, i) => {
          const count = countByCategory?.[code] ?? 0;
          return (
            <Reveal key={code} delay={i * 70} className={`${span}`}>
              <Link
                to={`/search?category=${code}`}
                className="group relative block h-full rounded-3xl overflow-hidden isolate shadow-sm hover:shadow-2xl hover:shadow-blue-900/20 transition-shadow"
              >
                <img
                  src={`/facilities/${photo}.jpg`}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover -z-10 transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-slate-950/10" />
                <div className="h-full p-5 flex flex-col justify-between text-white">
                  <div className="flex items-start justify-between">
                    <span className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    {count > 0 && (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/90 text-[11px] font-bold">
                        {count} {count === 1 ? 'facility' : 'facilities'}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold leading-tight">{name}</h3>
                    <p className="text-xs text-slate-200/90 mt-1 line-clamp-2">{desc}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-blue-200 group-hover:gap-2 transition-all">
                      Browse <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ featured facilities */

export const Featured = ({ loading, locations }) => (
  <section className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 to-white border-t border-slate-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <Reveal>
          <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full text-emerald-700 bg-emerald-50 border border-emerald-100">
            Live availability
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">Facilities with space right now</h2>
          <p className="mt-2 text-slate-500">The most open parking near you, updated as bays are booked.</p>
        </Reveal>
        <Link to="/search" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:text-blue-800 shrink-0">
          See all on the map <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {loading ? (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => <div key={i} className="h-80 rounded-3xl bg-slate-200 animate-pulse" />)}
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((loc, i) => (
            <Reveal key={loc.id} delay={(i % 3) * 80}>
              <Link
                to={`/parking/${loc.id}`}
                className="group h-full bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-2xl hover:shadow-slate-900/10 hover:-translate-y-1 transition-all flex flex-col overflow-hidden"
              >
                <FacilityImage src={loc.imageUrl} category={loc.category} alt={loc.name} className="h-48" iconClass="w-14 h-14">
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white/95 text-slate-800 shadow-sm">
                    {categoryOf(loc.category).label}
                  </span>
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-bold shadow">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" aria-hidden="true" />
                    {loc.availableSlots} free
                  </span>
                  <span className="absolute bottom-3 left-3 text-white font-bold text-sm drop-shadow">{loc.city}</span>
                </FacilityImage>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-extrabold text-slate-900 text-lg leading-snug group-hover:text-blue-700 transition-colors line-clamp-1">{loc.name}</h3>
                  <p className="mt-1 text-xs text-slate-500 flex items-center gap-1 line-clamp-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" /> {loc.address}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 line-clamp-2 leading-relaxed">{loc.description}</p>

                  <div className="mt-auto pt-5 flex items-end justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">From</p>
                      <p className="text-2xl font-black text-slate-900 leading-none">
                        ₹{loc.hourlyRate}<span className="text-xs font-semibold text-slate-400"> / hr</span>
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 group-hover:bg-blue-600 text-white text-xs font-bold transition-colors">
                      Book a bay <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  </section>
);

/* ------------------------------------------------------------------ how it works */

const STEPS = [
  { icon: Search, title: 'Search', text: 'Find parking by place, city or category.' },
  { icon: Grid, title: 'Pick a bay', text: 'Choose your time, then an open bay on the live map.' },
  { icon: CreditCard, title: 'Pay', text: 'UPI, card or NetBanking, confirmed in seconds.' },
  { icon: QrCode, title: 'Get your QR', text: 'Your ticket is ready instantly in the app.' },
  { icon: ScanLine, title: 'Drive in', text: 'Scan at the gate on the way in and out.' },
];

export const HowItWorks = () => (
  <section className="py-20 sm:py-28 bg-white border-t border-slate-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHead eyebrow="How it works" title="From search to parked in five steps">
        No circling, no queue at the booth, no cash.
      </SectionHead>

      <ol className="relative mt-14 grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
        <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-blue-200 via-indigo-300 to-emerald-300" aria-hidden="true" />
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <Reveal as="li" key={title} delay={i * 90} className="relative flex md:flex-col items-start md:items-center gap-4 md:gap-0 md:text-center">
            <span className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 shrink-0 ring-8 ring-white">
              <Icon className="w-7 h-7" aria-hidden="true" />
              <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white text-blue-700 text-xs font-extrabold flex items-center justify-center shadow ring-1 ring-slate-200">{i + 1}</span>
            </span>
            <div className="md:mt-5">
              <h3 className="text-base font-extrabold text-slate-900">{title}</h3>
              <p className="mt-1 text-sm text-slate-500 leading-relaxed md:px-2">{text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

/* ------------------------------------------------------------------ why smartpark (bento) */

const MiniBays = () => {
  const bays = ['t', 'f', 't', 't', 'f', 't', 'f', 'f', 't', 'p', 't', 'e'];
  const style = { t: 'bg-rose-400/20 border-rose-400/40', f: 'bg-emerald-400/20 border-emerald-400/50', p: 'bg-blue-500 border-blue-300 shadow-lg shadow-blue-500/40', e: 'bg-amber-400/20 border-amber-400/50' };
  return (
    <div className="grid grid-cols-6 gap-2 mt-6" aria-hidden="true">
      {bays.map((b, i) => (
        <div key={i} className={`h-12 rounded-lg border flex items-center justify-center ${style[b]}`}>
          {b === 'p' && <Check className="w-4 h-4 text-white" />}
          {b === 'e' && <Zap className="w-4 h-4 text-amber-300" />}
        </div>
      ))}
    </div>
  );
};

const HoldRing = () => (
  <svg viewBox="0 0 80 80" className="w-20 h-20" aria-hidden="true">
    <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="7" />
    <circle cx="40" cy="40" r="34" fill="none" stroke="#34d399" strokeWidth="7" strokeLinecap="round" strokeDasharray="213.6" strokeDashoffset="38" transform="rotate(-90 40 40)" />
    <text x="40" y="45" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="Plus Jakarta Sans, system-ui, sans-serif">15:00</text>
  </svg>
);

const cardBase = 'relative rounded-3xl border border-white/10 bg-white/[0.04] p-6 overflow-hidden';

export const Benefits = () => (
  <section className="relative py-20 sm:py-28 bg-[#050b1f] text-white overflow-hidden">
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="absolute -top-1/3 left-1/4 w-[60%] h-[80%]" style={{ background: 'radial-gradient(closest-side, rgba(37,99,235,0.25), transparent)' }} />
      <div className="absolute -bottom-1/3 right-0 w-[50%] h-[80%]" style={{ background: 'radial-gradient(closest-side, rgba(16,185,129,0.16), transparent)' }} />
    </div>
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHead eyebrow="Why SmartPark" title="Built so parking just works" tone="dark">
        Everything between "I'm on my way" and "I'm parked", handled.
      </SectionHead>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-6 gap-4">
        <Reveal className={`${cardBase} md:col-span-4`}>
          <span className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center"><Clock className="w-5 h-5" aria-hidden="true" /></span>
          <h3 className="mt-4 text-xl font-extrabold">See free bays before you leave</h3>
          <p className="mt-1 text-sm text-slate-400 max-w-md">A live bay map for the exact time you arrive. Choose the bay yourself, not a guess at the gate.</p>
          <MiniBays />
        </Reveal>

        <Reveal delay={80} className={`${cardBase} md:col-span-2 flex flex-col`}>
          <HoldRing />
          <h3 className="mt-4 text-lg font-extrabold">15-minute bay hold</h3>
          <p className="mt-1 text-sm text-slate-400">Your bay is reserved while you pay, so nobody takes it mid-checkout.</p>
        </Reveal>

        <Reveal delay={0} className={`${cardBase} md:col-span-2`}>
          <span className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center"><QrCode className="w-5 h-5" aria-hidden="true" /></span>
          <h3 className="mt-4 text-lg font-extrabold">Touch-free gate entry</h3>
          <p className="mt-1 text-sm text-slate-400">Show your QR ticket on the way in and out. No paper, no cash.</p>
        </Reveal>

        <Reveal delay={80} className={`${cardBase} md:col-span-2`}>
          <span className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center"><Zap className="w-5 h-5" aria-hidden="true" /></span>
          <h3 className="mt-4 text-lg font-extrabold">EV and accessible bays</h3>
          <p className="mt-1 text-sm text-slate-400 flex items-center gap-1.5">
            Filter for chargers or priority access <Accessibility className="w-4 h-4 text-slate-300" aria-hidden="true" />
          </p>
        </Reveal>

        <Reveal delay={160} className={`${cardBase} md:col-span-2`}>
          <span className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center"><Wallet className="w-5 h-5" aria-hidden="true" /></span>
          <h3 className="mt-4 text-lg font-extrabold">Fair cancellations</h3>
          <p className="mt-1 text-sm text-slate-400">Cancel at least one hour before your start time and the payment is refunded in full.</p>
        </Reveal>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ for operators */

const OPERATOR_TOOLS = [
  { icon: ScanLine, title: 'Gate scanner', text: 'Verify tickets and log entry and exit.' },
  { icon: Grid, title: 'Bay inventory', text: 'Add bays and take them out of service.' },
  { icon: LayoutDashboard, title: 'Live dashboard', text: 'Occupancy, bookings and revenue at a glance.' },
  { icon: FileText, title: 'Audit trail', text: 'Every sensitive action is recorded.' },
];

export const Operators = () => (
  <section className="py-20 sm:py-28 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full text-indigo-700 bg-indigo-50 border border-indigo-100">For facility teams</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">Run the whole facility from one console</h2>
          <p className="mt-3 text-slate-500 leading-relaxed max-w-lg">
            Managers handle the gate and their bays. Administrators manage facilities, people, bookings and the audit trail.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/login" className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold flex items-center gap-2 transition-colors">
              Staff sign in <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link to="/search" className="px-6 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-bold transition-colors">
              Browse as a driver
            </Link>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-4">
          {OPERATOR_TOOLS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 80} className="p-5 rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 hover:border-blue-300 hover:shadow-lg transition-all">
              <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center"><Icon className="w-5 h-5" aria-hidden="true" /></span>
              <h3 className="mt-3 font-extrabold text-slate-900">{title}</h3>
              <p className="mt-1 text-sm text-slate-500">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ faq */

const FAQS = [
  ['How long is my bay held?', 'Once you book, the bay is held for 15 minutes while you pay. If the payment is not completed in that time, the bay is released.'],
  ['Can I cancel a booking?', 'Yes, from your ticket page. Cancel at least one hour before the start time and a paid booking is refunded in full.'],
  ['How do I get in and out?', 'Your ticket has a QR code. The gate team scans it when you arrive and again when you leave.'],
  ['Which payment methods work?', 'UPI, debit or credit card and NetBanking. This build runs on a test gateway, so no real money moves.'],
  ['Are there EV and accessible bays?', 'Yes. On a facility page you can filter bays by type, including EV chargers and priority access bays.'],
];

export const Faq = () => (
  <section className="py-20 sm:py-28 bg-slate-50 border-t border-slate-100">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHead eyebrow="Good to know" title="Questions, answered" />
      <div className="mt-10 space-y-3">
        {FAQS.map(([q, a], i) => (
          <Reveal key={q} delay={i * 60}>
            <details className="group rounded-2xl bg-white border border-slate-200 open:border-blue-300 open:shadow-lg open:shadow-blue-900/5 transition-all">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown className="w-5 h-5 text-slate-400 shrink-0 transition-transform group-open:rotate-180 group-open:text-blue-600" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 -mt-1 text-sm text-slate-600 leading-relaxed">{a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ closing call to action */

export const FinalCta = () => (
  <section className="px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28 bg-slate-50">
    <Reveal className="max-w-7xl mx-auto relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-700 text-white px-6 sm:px-14 py-14 sm:py-20 text-center shadow-2xl shadow-blue-900/30">
      <div className="absolute inset-0 pointer-events-none opacity-30" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '26px 26px' }} />
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10" aria-hidden="true" />
      <div className="absolute -bottom-28 -left-16 w-72 h-72 rounded-full bg-emerald-400/20" aria-hidden="true" />
      <div className="relative max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-xs font-bold">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" /> Free for drivers
        </span>
        <h2 className="mt-5 text-3xl sm:text-5xl font-extrabold tracking-tight">Your next parking spot is waiting.</h2>
        <p className="mt-4 text-blue-100 text-base sm:text-lg">Create an account in under a minute and reserve your first bay.</p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/register" className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-blue-800 font-extrabold text-sm shadow-xl hover:bg-blue-50 hover:scale-[1.03] transition-all flex items-center justify-center gap-2">
            Create free account <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link to="/search" className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 font-bold text-sm transition-colors flex items-center justify-center gap-2">
            <Calendar className="w-4 h-4" aria-hidden="true" /> Find parking now
          </Link>
        </div>
      </div>
    </Reveal>
  </section>
);
