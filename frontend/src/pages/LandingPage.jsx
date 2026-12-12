import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Flame,
  Dumbbell,
  SlidersHorizontal,
  Scale,
  Bot,
  Star,
} from 'lucide-react';
import MessCard from '../components/MessCard';
import { DUMMY_MESSES, RECOMMENDED_MEALS } from '../data/messesData';
import { formatPrice } from '../utils/formatters';

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    icon: SlidersHorizontal,
    title: 'Search & Filter Nearby',
    description:
      'Filter messes by budget, Veg/Non-Veg preference, meal type, and distance from your hostel or office.',
  },
  {
    step: '02',
    icon: Scale,
    title: 'Check Menus & Nutrition',
    description:
      'Inspect today’s lunch and dinner menus, prices, and estimated calories, protein, and fibre before walking in.',
  },
  {
    step: '03',
    icon: Bot,
    title: 'Ask AI or Compare',
    description:
      'Compare up to 3 messes side-by-side or ask the AI Assistant for the best high-protein meal under your budget.',
  },
];

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState('all'); // 'all' | 'mess' | 'food'
  const navigate = useNavigate();

  // Derive sorted slices without mutating DUMMY_MESSES
  const nearbyMesses = [...DUMMY_MESSES]
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, 3);

  const popularMesses = [...DUMMY_MESSES]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  const todaysSpecials = DUMMY_MESSES.slice(0, 4);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (searchMode !== 'all') params.set('by', searchMode);
    const queryString = params.toString();
    navigate(queryString ? `/explore?${queryString}` : '/explore');
  };

  const searchPlaceholder =
    searchMode === 'mess'
      ? 'Search mess name or area (e.g., Annapurna, Kothrud)...'
      : searchMode === 'food'
        ? 'Search dish name (e.g., Paneer, Chicken, Rajma)...'
        : 'Search by mess name, area, or dish...';

  return (
    <div>
      {/* 1. Hero & Search Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-semibold text-orange-700">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Mess Discovery &amp; Nutrition
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Know what&apos;s cooking{' '}
              <span className="text-orange-600">before you go.</span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Discover nearby student &amp; professional messes, check today&apos;s
              lunch and dinner specials, compare prices, and track protein &amp;
              calories effortlessly.
            </p>

            {/* Search Mode Toggle: All | By Mess | By Dish */}
            <div className="mt-8 inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
              {[
                { id: 'all', label: 'All' },
                { id: 'mess', label: 'Search by Mess' },
                { id: 'food', label: 'Search by Food' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSearchMode(tab.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    searchMode === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mx-auto mt-3 flex max-w-xl flex-col gap-2.5 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  aria-label="Search messes or food"
                  className="w-full rounded-xl border border-slate-300 bg-white py-3 pr-4 pl-11 text-sm text-slate-900 placeholder-slate-400 shadow-sm focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700"
              >
                Explore Messes
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Quick Trust Points */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Live Lunch &amp; Dinner Menus
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Estimated Nutrition Breakdown
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Student-Friendly Budgets
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Nearby Messes Section */}
      <section className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
              <MapPin className="h-3.5 w-3.5" />
              Closest to you
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              Nearby Messes
            </h2>
          </div>
          <Link
            to="/explore?sort=distance"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            See all nearby
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {nearbyMesses.map((mess) => (
            <MessCard key={mess.id} mess={mess} />
          ))}
        </div>
      </section>

      {/* 3. Today's Special Dishes Section */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Today&apos;s Special Dishes
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Freshly updated specials across top messes with estimated macros.
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            Browse all menus
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {todaysSpecials.map((mess) => (
            <Link
              key={mess.id}
              to={`/mess/${mess.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-orange-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-orange-50 px-2.5 py-0.5 font-semibold text-orange-700">
                    {mess.currentMeal} Special
                  </span>
                  <span className="font-bold text-slate-900">
                    {formatPrice(mess.pricePerMeal)}
                  </span>
                </div>
                <h3 className="mt-3 line-clamp-2 text-base font-bold text-slate-900 group-hover:text-orange-600">
                  {mess.todaySpecial}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{mess.name}</p>
              </div>

              <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5 text-orange-500" />
                  {mess.nutrition.calories} kcal
                </span>
                <span className="inline-flex items-center gap-1">
                  <Dumbbell className="h-3.5 w-3.5 text-emerald-600" />
                  {mess.nutrition.protein}g protein
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Popular Messes Section */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Popular Messes
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Highest-rated messes trusted daily by students and working professionals.
            </p>
          </div>
          <Link
            to="/explore?sort=rating"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            View top rated
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popularMesses.map((mess) => (
            <MessCard key={mess.id} mess={mess} />
          ))}
        </div>
      </section>

      {/* 5. Recommended Meals Section */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Recommended Meals for You
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Smart picks balanced for protein, fibre, and student budgets.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {RECOMMENDED_MEALS.map((meal) => (
            <div
              key={meal.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {meal.badge}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {meal.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  at {meal.messName}
                </p>
                <p className="mt-3 text-sm text-slate-600">{meal.reason}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="flex items-center gap-3 text-xs font-medium text-slate-700">
                  <span>{formatPrice(meal.price)}</span>
                  <span>•</span>
                  <span>{meal.protein}g protein</span>
                  <span>•</span>
                  <span>{meal.calories} kcal</span>
                </div>
                <Link
                  to={`/mess/${meal.messId}`}
                  className="text-xs font-semibold text-orange-600 hover:text-orange-700"
                >
                  View →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. How MessMate Works Section */}
      <section className="border-y border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              How MessMate Works
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              From deciding where to eat to tracking your daily protein in 3 simple steps.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-600 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-extrabold text-slate-200">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. AI Assistant Introduction Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-orange-200 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
              <Sparkles className="h-3.5 w-3.5" />
              Meet MessMate AI
            </span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Ask for meals by budget, protein, or craving.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Our AI Assistant checks today&apos;s actual mess menus and prices so
              you get real, trustworthy recommendations—never made-up dishes or
              guessed prices.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/ai-assistant"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700"
              >
                <Bot className="h-4 w-4" />
                Try AI Assistant
              </Link>
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Explore Manually
              </Link>
            </div>
          </div>

          {/* Demo Chat Preview */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 text-xs font-semibold text-slate-700">
              <Bot className="h-4 w-4 text-orange-600" />
              MessMate AI Preview
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-slate-900 px-4 py-2.5 text-white">
                Where can I get a high-protein meal under ₹115 today?
              </div>
              <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-orange-50 px-4 py-3 text-slate-800">
                <p className="font-semibold text-orange-800">
                  Top Match: ProteinBowl Student Kitchen (₹110)
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Today&apos;s Lunch Special is{' '}
                  <strong>Grilled Chicken Tikka Bowl + Moong Dal</strong>{' '}
                  (est. 42g protein, 590 kcal) — 0.8 km away, rated 4.8★.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Call-to-Action Section (Customers & Mess Owners) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-900 px-6 py-10 text-white sm:flex-row sm:items-center sm:px-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400">
              <Star className="h-4 w-4 fill-orange-400" />
              For Students &amp; Mess Owners
            </div>
            <h2 className="mt-2 text-2xl font-bold">
              Ready to eat smarter or grow your mess?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Create a free student account to save favourites, or register your
              mess to publish daily menus in under 2 minutes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/register"
              className="shrink-0 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
            >
              Get Started Free
            </Link>
            <Link
              to="/explore"
              className="shrink-0 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Browse Messes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
