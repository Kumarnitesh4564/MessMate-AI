import { useState } from 'react';
import { Sparkles, Check, Plus } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

export default function FoodCard({ item, isSelected = false, onToggleSelect }) {
  const [imgError, setImgError] = useState(false);
  const isPureVeg = item.dietType === 'Pure Veg';

  return (
    <div
      className={`flex flex-col gap-4 rounded-2xl border bg-white p-4 shadow-sm transition-all sm:flex-row ${
        !item.isAvailable
          ? 'border-slate-200 opacity-65'
          : isSelected
            ? 'border-orange-400 ring-2 ring-orange-500/15'
            : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Dish Image */}
      <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-32 sm:w-32">
        {!imgError ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-orange-50 p-2 text-center text-xs font-semibold text-orange-700">
            {item.name}
          </div>
        )}
        {item.isSpecial && (
          <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-orange-600 px-2 py-0.5 text-[10px] font-bold text-white shadow">
            <Sparkles className="h-3 w-3" />
            Special
          </span>
        )}
      </div>

      {/* Dish Info & Nutrition */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              {/* Veg / Non-Veg Dot */}
              <span
                className={`inline-flex h-4 w-4 items-center justify-center rounded border ${
                  isPureVeg ? 'border-emerald-600' : 'border-red-600'
                }`}
                title={item.dietType}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isPureVeg ? 'bg-emerald-600' : 'bg-red-600'
                  }`}
                />
              </span>
              <h4 className="text-base font-bold text-slate-900">{item.name}</h4>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  item.isAvailable
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {item.isAvailable ? 'Available' : 'Sold Out'}
              </span>
              <span className="text-base font-extrabold text-slate-900">
                {formatPrice(item.price)}
              </span>
            </div>
          </div>

          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            {item.description}
          </p>
          <p className="mt-1 text-[11px] font-medium text-slate-400">
            Serving size: {item.servingSize}
          </p>
        </div>

        {/* Macro Grid + Select Toggle */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-slate-700">
            <span className="rounded-md bg-slate-100 px-2 py-1">
              {item.calories} kcal
            </span>
            <span className="rounded-md bg-emerald-50 px-2 py-1 text-emerald-800">
              {item.protein}g Protein
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-1">
              {item.carbs}g Carbs
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-1">
              {item.fats}g Fats
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-1">
              {item.fibre}g Fibre
            </span>
          </div>

          {onToggleSelect && item.isAvailable && (
            <button
              type="button"
              onClick={() => onToggleSelect(item.id)}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                isSelected
                  ? 'bg-orange-600 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {isSelected ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  In Meal Plan
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  Add to Calc
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
