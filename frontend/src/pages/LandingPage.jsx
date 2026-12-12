import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Sparkles,
  Salad,
  IndianRupee,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import MessCard from '../components/MessCard';
import { DUMMY_MESSES } from '../data/messesData';

const FEATURES = [
  {
    icon: IndianRupee,
    title: 'Transparent Daily Prices',
    description:
      "Compare single-meal thali rates and monthly tiffin plans before you walk in.",
  },
  {
    icon: Salad,
    title: 'Real Meal Nutrition',
    description:
      'See calories, protein, carbs, and fibre for every dish—clearly marked as verified or estimated.',
  },
  {
    icon: Sparkles,
    title: 'AI Meal Recommendations',
    description:
      'Ask our AI assistant for high-protein dinners under ₹100 using today’s actual menus.',
  },
];

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : '/explore');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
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

            {/* Quick Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mx-auto mt-8 flex max-w-xl flex-col gap-2.5 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search area, mess name, or dish (e.g., Paneer)..."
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
                Verified &amp; Estimated Macros
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Student-Friendly Budgets
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Why MessMate Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-slate-900">
                  {feature.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Messes Section */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Popular Messes Near You
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Updated daily with today&apos;s specials and nutritional highlights.
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:text-orange-700"
          >
            View all messes
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DUMMY_MESSES.map((mess) => (
            <MessCard key={mess.id} mess={mess} />
          ))}
        </div>
      </section>

      {/* Mess Owner Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-900 px-6 py-10 text-white sm:flex-row sm:items-center sm:px-10">
          <div>
            <h2 className="text-2xl font-bold">Run a Mess or Tiffin Service?</h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Publish your daily lunch and dinner menus in under 2 minutes and
              reach students &amp; professionals looking for healthy daily meals.
            </p>
          </div>
          <Link
            to="/register"
            className="shrink-0 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
          >
            Register Your Mess
          </Link>
        </div>
      </section>
    </div>
  );
}
