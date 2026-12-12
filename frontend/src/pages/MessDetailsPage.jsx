import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Scale,
} from 'lucide-react';
import FoodCard from '../components/FoodCard';
import MealNutritionSummary from '../components/MealNutritionSummary';
import { DUMMY_MESSES } from '../data/messesData';
import { formatPrice } from '../utils/formatters';

export default function MessDetailsPage() {
  const { id } = useParams();
  const mess = DUMMY_MESSES.find((m) => String(m.id) === String(id));

  // Build available meal tabs dynamically (show Breakfast only if items exist)
  const availableTabs = useMemo(() => {
    if (!mess) return [];
    const tabs = [];
    if (mess.menus.breakfast.length > 0) tabs.push('breakfast');
    tabs.push('lunch', 'dinner');
    return tabs;
  }, [mess]);

  const getAvailableIds = (targetMess, tab) => {
    if (!targetMess) return [];
    const items = targetMess.menus[tab] || [];
    return items.filter((item) => item.isAvailable).map((item) => item.id);
  };

  const [activeMealTab, setActiveMealTab] = useState('lunch');
  const [selectedItemIds, setSelectedItemIds] = useState(() =>
    getAvailableIds(mess, 'lunch')
  );

  const handleTabChange = (tab) => {
    setActiveMealTab(tab);
    setSelectedItemIds(getAvailableIds(mess, tab));
  };

  if (!mess) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Mess Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          We couldn&apos;t find a mess with ID &ldquo;{id}&rdquo;. It may have been removed.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Browse All Messes
        </Link>
      </div>
    );
  }

  const currentMenuItems = mess.menus[activeMealTab] || [];
  const selectedItems = currentMenuItems.filter((item) =>
    selectedItemIds.includes(item.id)
  );

  const toggleItemSelection = (itemId) => {
    setSelectedItemIds((prev) =>
      prev.includes(itemId)
        ? prev.filter((existingId) => existingId !== itemId)
        : [...prev, itemId]
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb Back Link */}
      <Link
        to="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-orange-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Explore Messes
      </Link>

      {/* Mess Overview Header Card */}
      <section className="mt-4 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {/* Photo Strip */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="h-56 sm:col-span-2 sm:h-72">
            <img
              src={mess.imageUrl}
              alt={mess.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="hidden h-72 sm:block">
            <img
              src={mess.photos?.[1] || mess.imageUrl}
              alt={`${mess.name} dish`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Info Body */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    mess.dietType === 'Pure Veg'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-amber-500 text-white'
                  }`}
                >
                  {mess.dietType}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    mess.isOpenNow
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {mess.isOpenNow ? `Open Now • ${mess.currentMeal}` : 'Closed Now'}
                </span>
              </div>

              <h1 className="mt-3 flex items-center gap-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                <span>{mess.name}</span>
                {mess.isVerified && (
                  <BadgeCheck
                    className="h-6 w-6 text-emerald-600"
                    title="Verified Mess"
                  />
                )}
              </h1>

              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  {mess.address} ({mess.distanceKm} km away)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-4 w-4 text-slate-400" />
                  {mess.phone}
                </span>
              </div>
            </div>

            {/* Rating & Pricing Box */}
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="border-r border-slate-200 pr-4">
                <div className="flex items-center gap-1 text-lg font-extrabold text-emerald-700">
                  <Star className="h-5 w-5 fill-emerald-600 text-emerald-600" />
                  <span>{mess.rating}</span>
                </div>
                <p className="text-xs text-slate-500">{mess.reviewCount} reviews</p>
              </div>
              <div className="border-r border-slate-200 pr-4">
                <p className="text-xs text-slate-500">Per Meal</p>
                <p className="text-lg font-extrabold text-slate-900">
                  {formatPrice(mess.pricePerMeal)}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Monthly Plan</p>
                <p className="text-lg font-extrabold text-slate-900">
                  {formatPrice(mess.monthlyPrice)}
                </p>
              </div>
            </div>
          </div>

          {/* Operating Hours + Today's Special */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 md:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4">
              <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Clock className="h-4 w-4 text-slate-400" />
                Operating Hours
              </h2>
              <div className="mt-2.5 grid grid-cols-3 gap-2 text-xs">
                <div>
                  <p className="font-semibold text-slate-700">Breakfast</p>
                  <p className="mt-0.5 text-slate-500">{mess.operatingHours.breakfast}</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-700">Lunch</p>
                  <p className="mt-0.5 text-slate-500">{mess.operatingHours.lunch}</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-700">Dinner</p>
                  <p className="mt-0.5 text-slate-500">{mess.operatingHours.dinner}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-2xl border border-orange-200 bg-orange-50/70 p-4">
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-orange-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  Today&apos;s Special
                </span>
                <p className="mt-1 text-base font-bold text-slate-900">
                  {mess.todaySpecial}
                </p>
              </div>
              <Link
                to="/compare"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50"
              >
                <Scale className="h-3.5 w-3.5 text-orange-600" />
                Compare
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Menu & Nutrition Calculator Section */}
      <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left 2 Columns: Meal Tabs + Food Cards */}
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-slate-900">Daily Menu</h2>

            {/* Meal Tabs */}
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
              {availableTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleTabChange(tab)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold capitalize transition-colors ${
                    activeMealTab === tab
                      ? 'bg-orange-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {currentMenuItems.length > 0 ? (
              currentMenuItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  isSelected={selectedItemIds.includes(item.id)}
                  onToggleSelect={toggleItemSelection}
                />
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
                No items listed for {activeMealTab} today.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Sticky Meal Nutrition Summary */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <MealNutritionSummary items={selectedItems} />
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900">
          Customer Reviews ({mess.reviews.length})
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {mess.reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">{review.author}</span>
                <span className="text-xs text-slate-400">{review.date}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-1 text-xs font-bold text-emerald-700">
                <Star className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600" />
                <span>{review.rating}.0 / 5</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {review.comment}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
