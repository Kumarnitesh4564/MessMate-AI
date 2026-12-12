import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, BadgeCheck, Flame, Dumbbell, Clock } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

export default function MessCard({ mess }) {
  const [imgError, setImgError] = useState(false);

  const isPureVeg = mess.dietType === 'Pure Veg';

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Image Header */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        {!imgError ? (
          <img
            src={mess.imageUrl}
            alt={mess.name}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-100 to-amber-50 text-sm font-medium text-orange-700">
            {mess.name}
          </div>
        )}

        {/* Top-left Diet Badge */}
        <span
          className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm ${
            isPureVeg
              ? 'bg-emerald-600 text-white'
              : 'bg-amber-500 text-white'
          }`}
        >
          {mess.dietType}
        </span>

        {/* Top-right Open Status */}
        <span
          className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-md ${
            mess.isOpenNow
              ? 'bg-slate-900/75 text-emerald-300'
              : 'bg-slate-900/75 text-slate-300'
          }`}
        >
          {mess.isOpenNow ? `Open • ${mess.currentMeal}` : 'Closed Now'}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        {/* Title & Rating */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="flex items-center gap-1.5 text-base font-bold text-slate-900">
            <span className="line-clamp-1">{mess.name}</span>
            {mess.isVerified && (
              <BadgeCheck
                className="h-4 w-4 shrink-0 text-emerald-600"
                title="Verified Mess"
              />
            )}
          </h3>
          <div className="flex shrink-0 items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 text-xs font-bold text-emerald-700">
            <Star className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600" />
            <span>{mess.rating}</span>
          </div>
        </div>

        {/* Location & Timing */}
        <div className="mt-1.5 flex items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-slate-400" />
            {mess.area} ({mess.distanceKm} km)
          </span>
        </div>
        <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
          <Clock className="h-3.5 w-3.5 text-slate-400" />
          <span>{mess.mealTiming}</span>
        </div>

        {/* Today's Special */}
        <div className="mt-3 rounded-xl bg-orange-50/80 p-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-700">
            Today&apos;s Special
          </p>
          <p className="mt-0.5 line-clamp-1 text-sm font-medium text-slate-800">
            {mess.todaySpecial}
          </p>
        </div>

        {/* Nutrition Quick Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-700">
            <Flame className="h-3.5 w-3.5 text-orange-500" />
            {mess.nutrition.calories} kcal
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-700">
            <Dumbbell className="h-3.5 w-3.5 text-emerald-600" />
            {mess.nutrition.protein}g protein
          </span>
          <span className="text-[11px] text-slate-400">
            {mess.nutrition.isEstimated ? 'Est.' : 'Verified'}
          </span>
        </div>

        {/* Footer Price & CTA */}
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3.5 mt-4">
          <div>
            <span className="text-lg font-bold text-slate-900">
              {formatPrice(mess.pricePerMeal)}
            </span>
            <span className="text-xs text-slate-500"> / meal</span>
          </div>
          <Link
            to={`/mess/${mess.id}`}
            className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-600"
          >
            View Menu
          </Link>
        </div>
      </div>
    </article>
  );
}
