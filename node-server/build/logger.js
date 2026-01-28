import { appendFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const formatMessage = (level, message, meta) => {
    const timestamp = new Date().toISOString();
    const metaStr = meta ? ` ${JSON.stringify(meta)}` : '';
    return `${timestamp} [${level.padEnd(5)}] ${JSON.stringify(message)}${metaStr}\n`;
};
const log = (level, message, meta) => {
    appendFileSync(join(__dirname, 'server.log'), formatMessage(level, message, meta));
};
export const debug = (message, meta) => log('DEBUG', message, meta);
export const info = (message, meta) => log('INFO', message, meta);
export const warn = (message, meta) => log('WARN', message, meta);
export const error = (message, meta) => log('ERROR', message, meta);
export const fatal = (message, meta) => log('FATAL', message, meta);
export default { debug, info, warn, error, fatal };
// Example usage:
// logger.info('Server started', { port: 3000 });
// logger.error('Database connection failed', { code: 'ECONNREFUSED' });
