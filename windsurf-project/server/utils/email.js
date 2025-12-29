// server/utils/email.js

const fs = require('fs');
const path = require('path');

const logDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}
const logFile = path.join(logDir, 'emails.log');

/**
 * Mock function to send an email.
 * Logs the email content to a file instead of sending it.
 * @param {object} options - The email options.
 * @param {string} options.to - The recipient's email address.
 * @param {string} options.subject - The email subject.
 * @param {string} options.text - The plain text body of the email.
 * @param {string} options.html - The HTML body of the email.
 */
exports.sendEmail = async (options) => {
  const emailLog = `
--- NEW EMAIL ---
To: ${options.to}
Subject: ${options.subject}
Text: ${options.text}
HTML: ${options.html}
Date: ${new Date().toISOString()}
-----------------
`;

  try {
    fs.appendFileSync(logFile, emailLog);
    console.log(`Email sent to ${options.to} (logged to emails.log)`);
  } catch (error) {
    console.error('Failed to log email:', error);
  }

  return Promise.resolve();
};
