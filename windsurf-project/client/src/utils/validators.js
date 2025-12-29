// client/src/utils/validators.js

/**
 * Validates an email address.
 * @param {string} email - The email to validate.
 * @returns {boolean} True if the email is valid.
 */
export const isValidEmail = (email) => {
  const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
};

/**
 * Validates if a password is strong enough.
 * (e.g., at least 6 characters)
 * @param {string} password - The password to validate.
 * @returns {boolean} True if the password is valid.
 */
export const isValidPassword = (password) => {
  return password && password.length >= 6;
};
