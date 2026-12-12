import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Scale,
  Plus,
  X,
  Star,
  BadgeCheck,
  Award,
  ArrowRight,
} from 'lucide-react';
import { DUMMY_MESSES } from '../data/messesData';
import { formatPrice } from '../utils/formatters';

const MAX_COMPARE = 3;

export default function MessComparisonPage() {
  // Pre-select first 2 messes so users immediately see how comparison works
  const [selectedIds, setSelectedIds] = useState([1, 2]);

  const selectedMesses = selectedIds
    .map((id) => DUMMY_MESSES.find((m) => m.id === id))
    .filter(Boolean);

  const toggleMess = (messId) => {
    setSelectedIds((prev) => {
      if (prev.includes(messId)) {
        return prev.filter((id) => id !== messId);
      }
      if (prev.length >= MAX_COMPARE) {
        return prev;
      }
      return [...prev, messId];
    });
  };

  // Helper to compute winner values for highlighting
  const lowestPrice =
    selectedMesses.length > 1
      ? Math.min(...selectedMesses.map((m) => m.pricePerMeal))
      : null;
  const highestProtein =
    selectedMesses.length > 1
      ? Math.max(...selectedMesses.map((m) => m.nutrition.protein))
      : null;
  const highestFibre =
    selectedMesses.length > 1
      ? Math.max(...selectedMesses.map((m) => m.nutrition.fibre))
      : null;
  const highestRating =
    selectedMesses.length > 1
      ? Math.max(...selectedMesses.map((m) => m.rating))
      : null;

  const getAvailableDishes = (mess) => {
    const all = [
      ...mess.menus.breakfast,
      ...mess.menus.lunch,
      ...mess.menus.dinner,
    ];
    return all.filter((item) => item.isAvailable);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
          <Scale className="h-3.5 w-3.5" />
          Side-by-Side Comparison
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
          Compare Messes
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Select up to {MAX_COMPARE} messes below to compare meal prices, macros,
          ratings, timings, and available dishes.
        </p>
      </div>

      {/* Mess Selector Pills */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-slate-900">
            Select Messes ({selectedIds.length}/{MAX_COMPARE} selected)
          </h2>
          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="text-xs font-semibold text-orange-600 hover:text-orange-700"
            >
              Clear selection
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2.5">
          {DUMMY_MESSES.map((mess) => {
            const isSelected = selectedIds.includes(mess.id);
            const isDisabled = !isSelected && selectedIds.length >= MAX_COMPARE;

            return (
              <button
                key={mess.id}
                type="button"
                disabled={isDisabled}
                onClick={() => toggleMess(mess.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'border-orange-600 bg-orange-600 text-white'
                    : isDisabled
                      ? 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-orange-400 hover:bg-orange-50/50'
                }`}
              >
                {isSelected ? (
                  <X className="h-3.5 w-3.5" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
                {mess.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Comparison Table or Empty State */}
      {selectedMesses.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <Scale className="mx-auto h-10 w-10 text-slate-300" />
          <h3 className="mt-3 text-lg font-bold text-slate-900">
            No messes selected
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Pick at least one mess above to start comparing.
          </p>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="w-48 p-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Criteria
                </th>
                {selectedMesses.map((mess) => (
                  <th key={mess.id} className="p-4 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/mess/${mess.id}`}
                          className="inline-flex items-center gap-1 text-base font-bold text-slate-900 hover:text-orange-600"
                        >
                          {mess.name}
                          {mess.isVerified && (
                            <BadgeCheck className="h-4 w-4 text-emerald-600" />
                          )}
                        </Link>
                        <p className="mt-0.5 text-xs font-normal text-slate-500">
                          {mess.area} • {mess.dietType}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleMess(mess.id)}
                        aria-label={`Remove ${mess.name}`}
                        className="rounded-lg p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {/* Meal Price */}
              <tr>
                <td className="p-4 font-semibold text-slate-700">
                  Meal Price (Single)
                </td>
                {selectedMesses.map((mess) => {
                  const isBest = mess.pricePerMeal === lowestPrice;
                  return (
                    <td key={mess.id} className="p-4">
                      <span className="text-base font-extrabold text-slate-900">
                        {formatPrice(mess.pricePerMeal)}
                      </span>
                      {isBest && (
                        <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                          <Award className="h-3 w-3" />
                          Best Price
                        </span>
                      )}
                      <p className="mt-0.5 text-xs text-slate-500">
                        Monthly: {formatPrice(mess.monthlyPrice)}
                      </p>
                    </td>
                  );
                })}
              </tr>

              {/* Rating */}
              <tr>
                <td className="p-4 font-semibold text-slate-700">Rating</td>
                {selectedMesses.map((mess) => {
                  const isBest = mess.rating === highestRating;
                  return (
                    <td key={mess.id} className="p-4">
                      <div className="inline-flex items-center gap-1 font-bold text-slate-900">
                        <Star className="h-4 w-4 fill-emerald-600 text-emerald-600" />
                        {mess.rating}
                        <span className="text-xs font-normal text-slate-500">
                          ({mess.reviewCount})
                        </span>
                      </div>
                      {isBest && (
                        <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                          Top Rated
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>

              {/* Calories */}
              <tr>
                <td className="p-4 font-semibold text-slate-700">
                  Calories (Est.)
                </td>
                {selectedMesses.map((mess) => (
                  <td key={mess.id} className="p-4 font-semibold text-slate-800">
                    {mess.nutrition.calories} kcal
                  </td>
                ))}
              </tr>

              {/* Protein */}
              <tr>
                <td className="p-4 font-semibold text-slate-700">
                  Protein (Est.)
                </td>
                {selectedMesses.map((mess) => {
                  const isBest = mess.nutrition.protein === highestProtein;
                  return (
                    <td key={mess.id} className="p-4">
                      <span className="font-bold text-slate-900">
                        {mess.nutrition.protein}g
                      </span>
                      {isBest && (
                        <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                          Highest Protein
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>

              {/* Fibre */}
              <tr>
                <td className="p-4 font-semibold text-slate-700">
                  Fibre (Est.)
                </td>
                {selectedMesses.map((mess) => {
                  const isBest = mess.nutrition.fibre === highestFibre;
                  return (
                    <td key={mess.id} className="p-4">
                      <span className="font-bold text-slate-900">
                        {mess.nutrition.fibre}g
                      </span>
                      {isBest && (
                        <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                          Highest Fibre
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>

              {/* Meal Timings */}
              <tr>
                <td className="p-4 font-semibold text-slate-700">
                  Meal Timings
                </td>
                {selectedMesses.map((mess) => (
                  <td key={mess.id} className="p-4 text-xs text-slate-600">
                    <p>
                      <strong className="text-slate-800">Lunch:</strong>{' '}
                      {mess.operatingHours.lunch}
                    </p>
                    <p className="mt-1">
                      <strong className="text-slate-800">Dinner:</strong>{' '}
                      {mess.operatingHours.dinner}
                    </p>
                  </td>
                ))}
              </tr>

              {/* Available Dishes */}
              <tr>
                <td className="p-4 align-top font-semibold text-slate-700">
                  Available Dishes Today
                </td>
                {selectedMesses.map((mess) => {
                  const dishes = getAvailableDishes(mess);
                  return (
                    <td key={mess.id} className="p-4 align-top">
                      <p className="text-xs font-semibold text-orange-700">
                        Special: {mess.todaySpecial}
                      </p>
                      <ul className="mt-2 space-y-1 text-xs text-slate-600">
                        {dishes.map((dish) => (
                          <li key={dish.id}>
                            • {dish.name} ({formatPrice(dish.price)})
                          </li>
                        ))}
                      </ul>
                      <Link
                        to={`/mess/${mess.id}`}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:text-orange-700"
                      >
                        View full menu
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
