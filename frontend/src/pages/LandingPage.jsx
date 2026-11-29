import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { FacilityImage } from '../components/common/FacilityImage';
import { HeroLot } from '../components/landing/HeroLot';
import { Benefits, Destinations, Faq, FinalCta, Featured, HowItWorks, Operators } from '../components/landing/Sections';
import {
  Search,
  MapPin,
  CreditCard,
  QrCode,
  Clock,
  ArrowRight,
  Building2,
  Plane,
  Train,
  ShoppingBag,
  Hospital,
  Camera,
  Zap,
  Check
} from 'lucide-react';

const HERO_FEATURES = [
  { icon: Clock, title: 'Live availability', text: 'See free bays update in real time' },
  { icon: QrCode, title: 'QR gate entry', text: 'Scan in and out, no tickets or cash' },
  { icon: CreditCard, title: 'UPI, card, NetBanking', text: 'Pay securely in a few seconds' },
  { icon: Zap, title: 'EV and accessible bays', text: 'Pick the bay type that fits you' },
];

export const LandingPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [featuredLocations, setFeaturedLocations] = useState([]);
  const [cities, setCities] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const heroFacility = featuredLocations[0];
  const [countByCategory, setCountByCategory] = useState({});

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const res = await api.get('/parking');
        if (res.success && res.data) {
          setFeaturedLocations([...res.data].sort((a, b) => b.availableSlots - a.availableSlots).slice(0, 6));
          setCities([...new Set(res.data.map((l) => l.city))].sort());
          setCountByCategory(res.data.reduce((acc, l) => ({ ...acc, [l.category]: (acc[l.category] || 0) + 1 }), {}));
          setStats({
            facilities: res.data.length,
            freeBays: res.data.reduce((sum, l) => sum + (l.availableSlots || 0), 0),
            cities: new Set(res.data.map((l) => l.city)).size,
          });
        }
      } catch (err) {
        console.warn('Could not load featured locations:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchLocations();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.append('query', searchQuery.trim());
    if (selectedCity) params.append('city', selectedCity);
    navigate(`/search?${params.toString()}`);
  };

  const categories = [
    { name: 'Hospitals', code: 'HOSPITAL', icon: Hospital, desc: 'Emergency triage & patient bays', color: 'bg-red-50 text-red-600 border-red-200' },
    { name: 'Malls', code: 'MALL', icon: ShoppingBag, desc: 'Shopping malls & cinema parking', color: 'bg-purple-50 text-purple-600 border-purple-200' },
    { name: 'Railway Stations', code: 'RAILWAY_STATION', icon: Train, desc: 'Direct platform connection', color: 'bg-amber-50 text-amber-600 border-amber-200' },
    { name: 'Airports', code: 'AIRPORT', icon: Plane, desc: 'Terminal 1 & 2 long-stay hubs', color: 'bg-blue-50 text-blue-600 border-blue-200' },
    { name: 'IT Parks', code: 'IT_PARK', icon: Building2, desc: 'Corporate tech-hub reserved lanes', color: 'bg-cyan-50 text-cyan-600 border-cyan-200' },
    { name: 'Tourist Spots', code: 'TOURIST_SPOT', icon: Camera, desc: 'Heritage monuments & gardens', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
  ];

  return (
    <div>
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden text-white bg-[#050b1f]">
        {/* Backdrop: soft colour pools (plain gradients, no blur filters) and a faint dot grid that fades out */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="hero-aurora absolute -top-1/3 -left-1/4 w-[70%] h-[120%]" style={{ background: 'radial-gradient(closest-side, rgba(37,99,235,0.45), transparent)' }} />
          <div className="hero-aurora absolute -top-1/4 -right-1/4 w-[60%] h-[110%]" style={{ background: 'radial-gradient(closest-side, rgba(99,102,241,0.38), transparent)', animationDelay: '-6s' }} />
          <div className="absolute -bottom-1/2 left-1/3 w-[60%] h-[90%]" style={{ background: 'radial-gradient(closest-side, rgba(16,185,129,0.22), transparent)' }} />
          <div
            className="absolute inset-0 opacity-[0.09]"
            style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}
          />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 45%, transparent 35%, #050b1f 100%)' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          {/* Left: message, search, proof */}
          <div className="lg:col-span-6 min-w-0 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full bg-white/[0.07] border border-white/15 text-blue-100 text-xs font-semibold mb-6">
              <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-extrabold uppercase tracking-wider">Live</span>
              {stats ? `${stats.freeBays} bays free across ${stats.cities} ${stats.cities === 1 ? 'city' : 'cities'}` : 'Real-time bay availability'}
            </div>

            <h1 className="text-[2.6rem] sm:text-6xl font-extrabold tracking-tight leading-[1.04]">
              Book your bay
              <span className="hero-shimmer block bg-gradient-to-r from-blue-400 via-emerald-300 to-blue-400 bg-clip-text text-transparent pb-1">
                before you arrive.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Reserve parking at hospitals, malls, airports and stations. Pay in seconds, then drive in with a QR ticket.
            </p>

            {/* Search */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-8 bg-white p-2 rounded-2xl shadow-2xl shadow-blue-950/70 ring-4 ring-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-1 text-slate-800 max-w-xl mx-auto lg:mx-0"
            >
              <div className="flex-1 min-w-0 flex items-center gap-2.5 px-3 py-2.5">
                <Search className="w-5 h-5 text-blue-600 shrink-0" aria-hidden="true" />
                <label htmlFor="hero-query" className="sr-only">Search parking</label>
                <input
                  id="hero-query"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Hospital, mall, airport…"
                  className="w-full min-w-0 text-sm font-medium bg-transparent focus:outline-none placeholder:text-slate-500"
                />
              </div>

              <div className="h-8 w-px bg-slate-200 hidden sm:block" />

              <div className="sm:w-36 flex items-center gap-2 px-3 py-2.5 border-t border-slate-100 sm:border-0">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                <label htmlFor="hero-city" className="sr-only">City</label>
                <select
                  id="hero-city"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full text-sm font-semibold text-slate-700 bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="">All cities</option>
                  {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
              >
                Find parking
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {/* Quick category chips */}
            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {categories.slice(0, 4).map((cat) => {
                const Icon = cat.icon;
                return (
                  <Link
                    key={cat.code}
                    to={`/search?category=${cat.code}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/10 hover:border-white/30 text-xs font-semibold text-slate-200 transition-all hover:-translate-y-0.5"
                  >
                    <Icon className="w-3.5 h-3.5 text-blue-300" aria-hidden="true" />
                    {cat.name}
                  </Link>
                );
              })}
            </div>

            {/* Proof */}
            {stats && (
              <dl className="mt-9 inline-grid grid-cols-3 divide-x divide-white/15 text-left">
                {[
                  [stats.freeBays, 'bays free now'],
                  [stats.facilities, 'facilities'],
                  [stats.cities, stats.cities === 1 ? 'city' : 'cities'],
                ].map(([value, label], i) => (
                  <div key={label} className={`${i === 0 ? 'pr-6' : 'px-6'}`}>
                    <dd className="text-2xl font-extrabold tabular-nums">{value}</dd>
                    <dt className="text-[11px] text-slate-400 mt-0.5">{label}</dt>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {/* Right: the product, framed like an app screen */}
          <div className="lg:col-span-6 min-w-0 relative max-w-xl mx-auto w-full pt-8 pb-14">
            <div className="absolute inset-0 -z-10 scale-90 rounded-full" aria-hidden="true" style={{ background: 'radial-gradient(closest-side, rgba(59,130,246,0.35), transparent)' }} />

            <div className="relative rounded-3xl bg-slate-900/80 border border-white/15 shadow-2xl shadow-black/50 overflow-hidden" aria-hidden="true">
              {/* window header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.04]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="flex gap-1.5 shrink-0">
                    <i className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                    <i className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <i className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </span>
                  <span className="ml-2 text-xs font-bold text-slate-200 truncate">{heroFacility?.name || 'Phoenix Marketcity Parking'} · Level 1</span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-300 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
                </span>
              </div>

              <div className="p-3 pb-0">
                <HeroLot className="w-full h-auto rounded-2xl" />
              </div>

              {/* footer: legend and the action */}
              <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-sm bg-emerald-400" /> Free</span>
                  <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-sm bg-blue-400" /> Your pick</span>
                  <span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-sm bg-amber-400" /> EV</span>
                </div>
                <span className="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold shadow-lg shadow-blue-600/30 shrink-0">Reserve A07 · ₹{heroFacility?.hourlyRate ?? 60}/hr</span>
              </div>
            </div>

            {/* Live facility card: sits on the lane, the car drives out from behind it */}
            <div className="hero-float absolute top-1/2 -left-4 sm:-left-12 -translate-y-1/2 w-60 rounded-2xl bg-white text-slate-900 p-2.5 shadow-2xl shadow-black/40 flex items-center gap-3" style={{ '--tilt': '-3deg' }} aria-hidden="true">
              <FacilityImage
                src={heroFacility?.imageUrl}
                category={heroFacility?.category || 'MALL'}
                alt={heroFacility?.name || 'Phoenix Marketcity Parking'}
                className="w-14 h-14 rounded-xl shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-extrabold leading-tight truncate">{heroFacility?.name || 'Phoenix Marketcity Parking'}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">₹{heroFacility?.hourlyRate ?? 60}/hr · {heroFacility?.city || 'Bangalore'}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> {heroFacility?.availableSlots ?? 18} free
                </p>
              </div>
            </div>

            {/* Payment chip */}
            <div className="hero-float absolute -top-3 left-6 sm:-left-2 rounded-xl bg-white text-slate-800 px-3.5 py-2.5 shadow-xl flex items-center gap-2" style={{ '--tilt': '4deg', animationDelay: '-2s' }} aria-hidden="true">
              <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Check className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold leading-tight">Paid via UPI<br /><span className="font-medium text-slate-500">in 3 seconds</span></span>
            </div>

            {/* Ticket */}
            <div className="hero-float absolute -bottom-9 right-2 sm:-right-5 w-56 rounded-2xl bg-white text-slate-900 p-3.5 shadow-2xl shadow-black/40 flex items-center gap-3" style={{ '--tilt': '3deg', animationDelay: '-4s' }} aria-hidden="true">
              <div className="w-14 h-14 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                <QrCode className="w-9 h-9" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-widest font-bold text-emerald-600">Confirmed</p>
                <p className="text-sm font-extrabold leading-tight">Bay A07 · Level 1</p>
                <p className="text-[11px] text-slate-500">Scan at the gate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Feature strip */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {HERO_FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 px-4 py-4 flex items-start gap-3 transition-colors">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/30 to-indigo-500/20 text-blue-200 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-white">{title}</span>
                  <span className="block text-xs text-slate-400 mt-0.5 leading-snug">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Destinations countByCategory={countByCategory} />
      <Featured loading={loading} locations={featuredLocations} />
      <HowItWorks />
      <Benefits />
      <Operators />
      <Faq />
      <FinalCta />
    </div>
  );
};
