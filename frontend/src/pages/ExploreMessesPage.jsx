import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  X,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Utensils,
} from 'lucide-react';
import MessCard from '../components/MessCard';
import { DUMMY_MESSES } from '../data/messesData';

const ITEMS_PER_PAGE = 4;

const PRICE_FILTERS = [
  { id: 'all', label: 'Any Price' },
  { id: 'under-80', label: 'Under ₹80' },
  { id: 'under-100', label: 'Under ₹100' },
  { id: '100-plus', label: '₹100 & above' },
];

const RATING_FILTERS = [
  { id: 0, label: 'All Ratings' },
  { id: 4.5, label: '4.5★ & above' },
  { id: 4.0, label: '4.0★ & above' },
];

const DIET_FILTERS = ['All', 'Pure Veg', 'Veg & Non-Veg'];
const MEAL_FILTERS = ['All', 'Breakfast', 'Lunch', 'Dinner'];

export default function ExploreMessesPage() {
  const [searchParams] = useSearchParams();

  // Initialize from URL query params (e.g., /explore?q=Paneer&sort=rating)
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [priceFilter, setPriceFilter] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [dietFilter, setDietFilter] = useState('All');
  const [mealType, setMealType] = useState('All');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'recommended');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const searchMode = searchParams.get('by') || 'all';

  // Helper to update any filter and always reset back to page 1
  const updateFilter = (setter) => (value) => {
    setter(value);
    setCurrentPage(1);
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setPriceFilter('all');
    setMinRating(0);
    setDietFilter('All');
    setMealType('All');
    setSortBy('recommended');
    setCurrentPage(1);
  };

  // Filter + sort messes efficiently using useMemo
  const filteredMesses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = DUMMY_MESSES.filter((mess) => {
      // 1. Search filter (mess name, area, today's special, or menu items)
      if (q) {
        const matchesMess =
          mess.name.toLowerCase().includes(q) ||
          mess.area.toLowerCase().includes(q);
        const allDishes = [
          ...mess.menus.breakfast,
          ...mess.menus.lunch,
          ...mess.menus.dinner,
        ];
        const matchesFood =
          mess.todaySpecial.toLowerCase().includes(q) ||
          allDishes.some((item) => item.name.toLowerCase().includes(q));

        if (searchMode === 'mess' && !matchesMess) return false;
        if (searchMode === 'food' && !matchesFood) return false;
        if (searchMode === 'all' && !matchesMess && !matchesFood) return false;
      }

      // 2. Price filter
      if (priceFilter === 'under-80' && mess.pricePerMeal > 80) return false;
      if (priceFilter === 'under-100' && mess.pricePerMeal > 100) return false;
      if (priceFilter === '100-plus' && mess.pricePerMeal < 100) return false;

      // 3. Rating filter
      if (minRating > 0 && mess.rating < minRating) return false;

      // 4. Diet filter
      if (dietFilter !== 'All' && mess.dietType !== dietFilter) return false;

      // 5. Meal type filter
      if (mealType !== 'All' && !mess.mealTypes.includes(mealType)) return false;

      return true;
    });

    // 6. Sorting (spread copy to avoid mutating)
    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'distance':
          return a.distanceKm - b.distanceKm;
        case 'rating':
          return b.rating - a.rating;
        case 'price-low':
          return a.pricePerMeal - b.pricePerMeal;
        case 'price-high':
          return b.pricePerMeal - a.pricePerMeal;
        case 'protein':
          return b.nutrition.protein - a.nutrition.protein;
        default:
          return b.isVerified - a.isVerified || b.rating - a.rating;
      }
    });
  }, [searchQuery, searchMode, priceFilter, minRating, dietFilter, mealType, sortBy]);

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredMesses.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedMesses = filteredMesses.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const hasActiveFilters =
    searchQuery ||
    priceFilter !== 'all' ||
    minRating > 0 ||
    dietFilter !== 'All' ||
    mealType !== 'All';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Explore Messes
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Compare daily menus, prices, and estimated nutrition across nearby messes.
          </p>
        </div>

        {/* Mobile Filter Toggle */}
        <button
          type="button"
          onClick={() => setMobileFiltersOpen((prev) => !prev)}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" />
          {mobileFiltersOpen ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      {/* Main Grid: Filter Sidebar + Results */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Filter Sidebar */}
        <aside
          className={`${
            mobileFiltersOpen ? 'block' : 'hidden'
          } space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:block lg:self-start`}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Filters</h2>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:text-orange-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>

          {/* Diet Type */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Dietary Preference
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {DIET_FILTERS.map((diet) => (
                <button
                  key={diet}
                  type="button"
                  onClick={() => updateFilter(setDietFilter)(diet)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    dietFilter === diet
                      ? 'bg-orange-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {diet}
                </button>
              ))}
            </div>
          </div>

          {/* Meal Type */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Meal Type
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {MEAL_FILTERS.map((meal) => (
                <button
                  key={meal}
                  type="button"
                  onClick={() => updateFilter(setMealType)(meal)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    mealType === meal
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {meal}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Price Per Meal
            </h3>
            <div className="mt-2.5 space-y-2">
              {PRICE_FILTERS.map((option) => (
                <label
                  key={option.id}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700"
                >
                  <input
                    type="radio"
                    name="priceFilter"
                    checked={priceFilter === option.id}
                    onChange={() => updateFilter(setPriceFilter)(option.id)}
                    className="h-4 w-4 accent-orange-600"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Rating Filter */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Minimum Rating
            </h3>
            <div className="mt-2.5 space-y-2">
              {RATING_FILTERS.map((option) => (
                <label
                  key={option.id}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700"
                >
                  <input
                    type="radio"
                    name="ratingFilter"
                    checked={minRating === option.id}
                    onChange={() => updateFilter(setMinRating)(option.id)}
                    className="h-4 w-4 accent-orange-600"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Results Column */}
        <div className="lg:col-span-3">
          {/* Search + Sort Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => updateFilter(setSearchQuery)(e.target.value)}
                placeholder="Search by mess, area, or dish..."
                aria-label="Search messes"
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => updateFilter(setSearchQuery)('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="sortBy" className="text-xs font-semibold text-slate-500">
                Sort:
              </label>
              <select
                id="sortBy"
                value={sortBy}
                onChange={(e) => updateFilter(setSortBy)(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 focus:border-orange-500 focus:outline-none"
              >
                <option value="recommended">Recommended</option>
                <option value="distance">Nearest First</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="protein">Highest Protein</option>
              </select>
            </div>
          </div>

          {/* Result Count */}
          <p className="mt-4 text-xs font-medium text-slate-500">
            Showing {filteredMesses.length === 0 ? 0 : startIdx + 1}–
            {Math.min(startIdx + ITEMS_PER_PAGE, filteredMesses.length)} of{' '}
            {filteredMesses.length} messes
          </p>

          {/* Mess Cards Grid or Empty State */}
          {paginatedMesses.length > 0 ? (
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {paginatedMesses.map((mess) => (
                <MessCard key={mess.id} mess={mess} />
              ))}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600">
                <Utensils className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                No messes match your filters
              </h3>
              <p className="mt-1 max-w-sm text-sm text-slate-500">
                Try clearing your search term or relaxing your price and dietary filters.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
              >
                <RotateCcw className="h-4 w-4" />
                Reset All Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-50"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`h-9 w-9 rounded-lg text-xs font-bold transition-colors ${
                    safePage === page
                      ? 'bg-orange-600 text-white'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-50"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
