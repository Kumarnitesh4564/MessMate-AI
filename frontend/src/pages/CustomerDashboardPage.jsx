import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Bookmark,
  Heart,
  Sliders,
  History,
  CheckCircle2,
  Trash2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import MessCard from '../components/MessCard';
import { useUser } from '../hooks/useUser';
import { DUMMY_MESSES } from '../data/messesData';
import { formatPrice } from '../utils/formatters';

const FOOD_TAG_OPTIONS = [
  'High Protein',
  'Low Oil',
  'Home-Style',
  'High Fibre',
  'North Indian',
  'South Indian',
];

const DIETARY_OPTIONS = ['Pure Veg', 'Veg & Non-Veg', 'Eggitarian'];

export default function CustomerDashboardPage() {
  const {
    profile,
    savedMessIds,
    favouriteMealIds,
    preferences,
    recommendationHistory,
    toggleSaveMess,
    toggleFavouriteMeal,
    updateProfile,
    updatePreferences,
  } = useUser();

  const [activeTab, setActiveTab] = useState('saved');
  const [profileForm, setProfileForm] = useState(profile);
  const [prefsForm, setPrefsForm] = useState(preferences);
  const [saveMessage, setSaveMessage] = useState('');

  // Resolve saved messes from DUMMY_MESSES
  const savedMesses = DUMMY_MESSES.filter((mess) =>
    savedMessIds.includes(mess.id)
  );

  // Resolve favourite meals across all messes
  const favouriteMeals = DUMMY_MESSES.flatMap((mess) =>
    [...mess.menus.breakfast, ...mess.menus.lunch, ...mess.menus.dinner]
      .filter((item) => favouriteMealIds.includes(item.id))
      .map((item) => ({ ...item, messId: mess.id, messName: mess.name }))
  );

  const showSavedFeedback = (text) => {
    setSaveMessage(text);
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    if (!profileForm.name.trim() || !profileForm.email.trim()) return;
    updateProfile(profileForm);
    showSavedFeedback('Profile updated successfully.');
  };

  const handlePrefsSubmit = (e) => {
    e.preventDefault();
    updatePreferences(prefsForm);
    showSavedFeedback('Food & budget preferences saved.');
  };

  const toggleFoodTag = (tag) => {
    setPrefsForm((prev) => ({
      ...prev,
      foodTags: prev.foodTags.includes(tag)
        ? prev.foodTags.filter((t) => t !== tag)
        : [...prev.foodTags, tag],
    }));
  };

  const tabs = [
    { id: 'saved', label: `Saved Messes (${savedMesses.length})`, icon: Bookmark },
    { id: 'favourites', label: `Favourite Meals (${favouriteMeals.length})`, icon: Heart },
    { id: 'preferences', label: 'Preferences', icon: Sliders },
    { id: 'history', label: 'Recommendation History', icon: History },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-600 text-xl font-extrabold text-white">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Welcome back, {profile.name}
            </h1>
            <p className="text-sm text-slate-500">
              {profile.location} • Budget: {formatPrice(preferences.maxMealBudget)}/meal •{' '}
              {preferences.dietaryType}
            </p>
          </div>
        </div>

        <Link
          to="/ai-assistant"
          className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
        >
          <Sparkles className="h-4 w-4" />
          Ask AI Assistant
        </Link>
      </div>

      {/* Save Feedback Toast */}
      {saveMessage && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {saveMessage}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${
                isActive
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {/* 1. Saved Messes */}
        {activeTab === 'saved' && (
          <div>
            {savedMesses.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {savedMesses.map((mess) => (
                  <div key={mess.id} className="flex flex-col gap-2">
                    <MessCard mess={mess} />
                    <button
                      type="button"
                      onClick={() => toggleSaveMess(mess.id)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove from Saved
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <Bookmark className="mx-auto h-10 w-10 text-slate-300" />
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  No saved messes yet
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Explore nearby messes and save your daily favourites.
                </p>
                <Link
                  to="/explore"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  Explore Messes
                </Link>
              </div>
            )}
          </div>
        )}

        {/* 2. Favourite Meals */}
        {activeTab === 'favourites' && (
          <div>
            {favouriteMeals.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {favouriteMeals.map((meal) => (
                  <div
                    key={meal.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase text-orange-600">
                        {meal.messName}
                      </span>
                      <h3 className="text-base font-bold text-slate-900">
                        {meal.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {formatPrice(meal.price)} • {meal.calories} kcal •{' '}
                        {meal.protein}g protein
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/mess/${meal.messId}`}
                        className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-orange-600"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleFavouriteMeal(meal.id)}
                        aria-label={`Remove ${meal.name}`}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
                No favourite meals saved yet.
              </div>
            )}
          </div>
        )}

        {/* 3. Food, Dietary & Budget Preferences */}
        {activeTab === 'preferences' && (
          <form
            onSubmit={handlePrefsSubmit}
            className="max-w-2xl space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Dietary &amp; Food Preferences
              </h2>
              <p className="text-xs text-slate-500">
                Used to personalize your meal recommendations and AI suggestions.
              </p>
            </div>

            {/* Dietary Type */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Dietary Type
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {DIETARY_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      setPrefsForm((prev) => ({ ...prev, dietaryType: option }))
                    }
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                      prefsForm.dietaryType === option
                        ? 'bg-orange-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Food Tags */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Food Preferences
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {FOOD_TAG_OPTIONS.map((tag) => {
                  const active = prefsForm.foodTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleFoodTag(tag)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget Preferences */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="maxMealBudget"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  Max Budget Per Meal (₹)
                </label>
                <input
                  id="maxMealBudget"
                  type="number"
                  min={40}
                  max={500}
                  value={prefsForm.maxMealBudget}
                  onChange={(e) =>
                    setPrefsForm((prev) => ({
                      ...prev,
                      maxMealBudget: Number(e.target.value),
                    }))
                  }
                  className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="monthlyBudget"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  Monthly Tiffin Budget (₹)
                </label>
                <input
                  id="monthlyBudget"
                  type="number"
                  min={1000}
                  max={15000}
                  step={100}
                  value={prefsForm.monthlyBudget}
                  onChange={(e) =>
                    setPrefsForm((prev) => ({
                      ...prev,
                      monthlyBudget: Number(e.target.value),
                    }))
                  }
                  className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
            >
              Save Preferences
            </button>
          </form>
        )}

        {/* 4. Recommendation History */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            {recommendationHistory.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div>
                  <span className="text-xs font-medium text-slate-400">
                    {item.date}
                  </span>
                  <p className="mt-1 text-xs italic text-slate-600">
                    &ldquo;{item.query}&rdquo;
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-slate-900">
                    {item.recommendedDish}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {item.messName} • {formatPrice(item.price)} • {item.protein}g
                    protein
                  </p>
                </div>
                <Link
                  to={`/mess/${item.messId}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-600"
                >
                  View Mess
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* 5. User Profile */}
        {activeTab === 'profile' && (
          <form
            onSubmit={handleProfileSubmit}
            className="max-w-2xl space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-bold text-slate-900">
              Account Profile
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="profileName"
                  className="block text-xs font-semibold text-slate-600"
                >
                  Full Name
                </label>
                <input
                  id="profileName"
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) =>
                    setProfileForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="profileEmail"
                  className="block text-xs font-semibold text-slate-600"
                >
                  Email Address
                </label>
                <input
                  id="profileEmail"
                  type="email"
                  required
                  value={profileForm.email}
                  onChange={(e) =>
                    setProfileForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="profileLocation"
                  className="block text-xs font-semibold text-slate-600"
                >
                  Preferred Area
                </label>
                <input
                  id="profileLocation"
                  type="text"
                  value={profileForm.location}
                  onChange={(e) =>
                    setProfileForm((prev) => ({
                      ...prev,
                      location: e.target.value,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="profileOrg"
                  className="block text-xs font-semibold text-slate-600"
                >
                  College / Workplace
                </label>
                <input
                  id="profileOrg"
                  type="text"
                  value={profileForm.collegeOrCompany}
                  onChange={(e) =>
                    setProfileForm((prev) => ({
                      ...prev,
                      collegeOrCompany: e.target.value,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              className="rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
            >
              Update Profile
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
