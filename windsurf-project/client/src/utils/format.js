// client/src/utils/format.js

/**
 * Truncates a string to a specified length.
 * @param {string} str - The string to truncate.
 * @param {number} num - The maximum length of the string.
 * @returns {string} The truncated string.
 */
export const truncate = (str, num) => {
  if (!str) return '';
  if (str.length <= num) {
    return str;
  }
  return str.slice(0, num) + '...';
};

/**
 * Formats a number as a currency (example).
 * @param {number} number - The number to format.
 * @returns {string} The formatted currency string.
 */
export const formatCurrency = (number) => {
    if (typeof number !== 'number') return '';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(number);
}
