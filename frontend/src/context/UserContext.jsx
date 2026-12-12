import { useState } from 'react';
import { UserContext } from './createUserContext';

const INITIAL_USER_STATE = {
  profile: {
    name: 'Nitesh Kumar',
    email: 'nitesh.student@messmate.in',
    role: 'Customer',
    location: 'Kothrud, Pune',
    collegeOrCompany: 'MIT World Peace University',
  },
  savedMessIds: [1, 2],
  favouriteMealIds: [102, 201, 501],
  preferences: {
    dietaryType: 'Veg & Non-Veg',
    maxMealBudget: 110,
    monthlyBudget: 3500,
    foodTags: ['High Protein', 'Home-Style', 'Low Oil'],
  },
  recommendationHistory: [
    {
      id: 'hist-1',
      date: 'Today, 12:10 PM',
      query: 'High-protein lunch under ₹115 near me',
      recommendedDish: 'Grilled Chicken Tikka Bowl + Moong Dal',
      messId: 2,
      messName: 'ProteinBowl Student Kitchen',
      price: 110,
      protein: 42,
    },
    {
      id: 'hist-2',
      date: 'Yesterday, 7:45 PM',
      query: 'Light vegetarian dinner under ₹80',
      recommendedDish: 'Dal Tadka, Bhindi Fry & 4 Phulkas',
      messId: 3,
      messName: 'Saffron Spice Tiffin House',
      price: 75,
      protein: 19,
    },
  ],
};

export function UserProvider({ children }) {
  const [profile, setProfile] = useState(INITIAL_USER_STATE.profile);
  const [savedMessIds, setSavedMessIds] = useState(
    INITIAL_USER_STATE.savedMessIds
  );
  const [favouriteMealIds, setFavouriteMealIds] = useState(
    INITIAL_USER_STATE.favouriteMealIds
  );
  const [preferences, setPreferences] = useState(
    INITIAL_USER_STATE.preferences
  );
  const [recommendationHistory] = useState(
    INITIAL_USER_STATE.recommendationHistory
  );

  const toggleSaveMess = (messId) => {
    setSavedMessIds((prev) =>
      prev.includes(messId)
        ? prev.filter((id) => id !== messId)
        : [...prev, messId]
    );
  };

  const toggleFavouriteMeal = (mealId) => {
    setFavouriteMealIds((prev) =>
      prev.includes(mealId)
        ? prev.filter((id) => id !== mealId)
        : [...prev, mealId]
    );
  };

  const updateProfile = (updatedFields) => {
    setProfile((prev) => ({ ...prev, ...updatedFields }));
  };

  const updatePreferences = (updatedPrefs) => {
    setPreferences((prev) => ({ ...prev, ...updatedPrefs }));
  };

  return (
    <UserContext.Provider
      value={{
        profile,
        savedMessIds,
        favouriteMealIds,
        preferences,
        recommendationHistory,
        toggleSaveMess,
        toggleFavouriteMeal,
        updateProfile,
        updatePreferences,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
