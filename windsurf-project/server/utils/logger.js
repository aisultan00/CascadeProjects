// server/utils/logger.js

const fs = require('fs-extra');
const path = require('path');

const logsDir = path.join(__dirname, '../logs');

// Ensure logs directory exists
fs.ensureDirSync(logsDir);

/**
 * Simple file-based logging utility
 */
class Logger {
  constructor(filename = 'app.log') {
    this.filename = filename;
    this.filepath = path.join(logsDir, filename);
  }

  log(level, message, metadata = {}) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      message,
      ...metadata,
    };

    const logString = `[${timestamp}] [${level}] ${message}${Object.keys(metadata).length > 0 ? '\n' + JSON.stringify(metadata, null, 2) : ''}\n`;

    // Console output
    if (level === 'ERROR') {
      console.error(logString);
    } else if (level === 'WARN') {
      console.warn(logString);
    } else {
      console.log(logString);
    }

    // File output
    try {
      fs.appendFileSync(this.filepath, logString);
    } catch (error) {
      console.error('Failed to write to log file:', error);
    }
  }

  info(message, metadata) {
    this.log('INFO', message, metadata);
  }

  warn(message, metadata) {
    this.log('WARN', message, metadata);
  }

  error(message, metadata) {
    this.log('ERROR', message, metadata);
  }

  debug(message, metadata) {
    if (process.env.NODE_ENV === 'development') {
      this.log('DEBUG', message, metadata);
    }
  }
}

// Export singleton instance
module.exports = new Logger('app.log');
