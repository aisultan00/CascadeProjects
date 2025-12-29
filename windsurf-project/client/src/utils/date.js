// client/src/utils/date.js

import { format, formatDistanceToNow } from 'date-fns';

/**
 * Formats a date string into a more readable format.
 * e.g., "November 26, 2025"
 * @param {string | Date} date - The date to format.
 * @returns {string} The formatted date string.
 */
export const formatDate = (date) => {
  if (!date) return '';
  return format(new Date(date), 'MMMM d, yyyy');
};

/**
 * Formats a date to show the distance to now.
 * e.g., "about 2 hours ago"
 * @param {string | Date} date - The date to format.
 * @returns {string} The formatted relative time string.
 */
export const formatDateDistance = (date) => {
  if (!date) return '';
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};
