/**
 * Formats a numeric price into Indian Rupees (₹).
 * @param {number} amount
 * @returns {string}
 */
export function formatPrice(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}
