import { Info, Calculator } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

export default function MealNutritionSummary({ items = [] }) {
  // Combine nutritional totals across all selected food items
  const totals = items.reduce(
    (acc, item) => ({
      price: acc.price + item.price,
      calories: acc.calories + item.calories,
      protein: acc.protein + item.protein,
      carbs: acc.carbs + item.carbs,
      fats: acc.fats + item.fats,
      fibre: acc.fibre + item.fibre,
    }),
    { price: 0, calories: 0, protein: 0, carbs: 0, fats: 0, fibre: 0 }
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
            <Calculator className="h-4 w-4" />
          </div>
          <h3 className="text-base font-bold text-slate-900">
            Meal Nutrition Summary
          </h3>
        </div>
        <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
          Estimated Values
        </span>
      </div>

      <p className="mt-2 text-xs text-slate-500">
        Combined totals for{' '}
        <span className="font-semibold text-slate-700">
          {items.length} selected {items.length === 1 ? 'item' : 'items'}
        </span>
        . Toggle dishes on the left to customize your meal.
      </p>

      {/* Macro Totals Grid */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-[11px] font-medium text-slate-500">Total Cost</p>
          <p className="mt-0.5 text-lg font-extrabold text-slate-900">
            {formatPrice(totals.price)}
          </p>
        </div>
        <div className="rounded-xl bg-orange-50 p-3">
          <p className="text-[11px] font-medium text-orange-700">Calories</p>
          <p className="mt-0.5 text-lg font-extrabold text-orange-900">
            {totals.calories} kcal
          </p>
        </div>
        <div className="rounded-xl bg-emerald-50 p-3">
          <p className="text-[11px] font-medium text-emerald-700">Protein</p>
          <p className="mt-0.5 text-lg font-extrabold text-emerald-900">
            {totals.protein}g
          </p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-[11px] font-medium text-slate-500">Carbs</p>
          <p className="mt-0.5 text-lg font-extrabold text-slate-900">
            {totals.carbs}g
          </p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-[11px] font-medium text-slate-500">Fats</p>
          <p className="mt-0.5 text-lg font-extrabold text-slate-900">
            {totals.fats}g
          </p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-[11px] font-medium text-slate-500">Fibre</p>
          <p className="mt-0.5 text-lg font-extrabold text-slate-900">
            {totals.fibre}g
          </p>
        </div>
      </div>

      {/* Transparency Disclaimer */}
      <div className="mt-4 flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-500">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
        <span>
          Nutritional values are standard portion estimates and may vary slightly
          based on daily kitchen preparation.
        </span>
      </div>
    </div>
  );
}
