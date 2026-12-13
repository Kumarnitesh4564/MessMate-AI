import { DUMMY_MESSES } from '../data/messesData';
import { formatPrice } from '../utils/formatters';

/**
 * Sends a user prompt to the AI assistant.
 * Phase 2: Returns a grounded mock response from DUMMY_MESSES.
 * Phase 6: Replace this body with `return api.post('/ai/chat', { message, preferences })`.
 */
export async function sendChatMessage(message, preferences) {
  await new Promise((resolve) => setTimeout(resolve, 750));

  const q = message.toLowerCase();

  if (q.includes('protein')) {
    const topProtein = [...DUMMY_MESSES].sort(
      (a, b) => b.nutrition.protein - a.nutrition.protein
    )[0];
    return {
      text: `For high protein today, I recommend **${topProtein.name}** (${topProtein.area}). Their today's special is "${topProtein.todaySpecial}" for ${formatPrice(topProtein.pricePerMeal)} with an estimated **${topProtein.nutrition.protein}g protein** and ${topProtein.nutrition.calories} kcal.`,
      messId: topProtein.id,
      messName: topProtein.name,
    };
  }

  if (q.includes('veg') || q.includes('80') || q.includes('budget')) {
    const budgetVeg =
      DUMMY_MESSES.find(
        (m) => m.dietType === 'Pure Veg' && m.pricePerMeal <= 80
      ) || DUMMY_MESSES[0];
    return {
      text: `Great budget Pure Veg option: **${budgetVeg.name}** at ${formatPrice(budgetVeg.pricePerMeal)}/meal. Today's special is "${budgetVeg.todaySpecial}" (est. ${budgetVeg.nutrition.calories} kcal, ${budgetVeg.nutrition.protein}g protein, ${budgetVeg.nutrition.fibre}g fibre).`,
      messId: budgetVeg.id,
      messName: budgetVeg.name,
    };
  }

  if (q.includes('compare')) {
    const [m1, m2] = DUMMY_MESSES;
    return {
      text: `Quick comparison: **${m1.name}** (${formatPrice(m1.pricePerMeal)}, ${m1.dietType}, ${m1.nutrition.protein}g protein) is cheaper and closer (${m1.distanceKm} km), while **${m2.name}** (${formatPrice(m2.pricePerMeal)}, ${m2.dietType}, ${m2.nutrition.protein}g protein) gives almost double the protein. You can compare up to 3 messes side-by-side on the Compare page.`,
      messId: m2.id,
      messName: 'Open Compare Page',
      route: '/compare',
    };
  }

  // Default grounded response using user's budget preference
  const maxBudget = preferences?.maxMealBudget || 110;
  const match =
    DUMMY_MESSES.find((m) => m.pricePerMeal <= maxBudget) || DUMMY_MESSES[0];

  return {
    text: `Based on your ₹${maxBudget}/meal budget, **${match.name}** (${match.area}) is a strong match right now at ${formatPrice(match.pricePerMeal)}. Today's special: "${match.todaySpecial}" (est. ${match.nutrition.calories} kcal, ${match.nutrition.protein}g protein).`,
    messId: match.id,
    messName: match.name,
  };
}
