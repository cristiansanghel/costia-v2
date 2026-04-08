"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppError = void 0;
exports.sleep = sleep;
exports.retry = retry;
exports.parseRomanianDate = parseRomanianDate;
exports.formatRomanianDate = formatRomanianDate;
exports.slugify = slugify;
exports.clamp = clamp;
class AppError extends Error {
    constructor(statusCode, code, message) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        this.name = 'AppError';
    }
}
exports.AppError = AppError;
async function sleep(ms) {
    await new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}
async function retry(fn, retries = 3, delayMs = 500) {
    let lastError;
    for (let attempt = 0; attempt < retries; attempt += 1) {
        try {
            return await fn();
        }
        catch (error) {
            lastError = error;
            if (attempt < retries - 1) {
                await sleep(delayMs);
            }
        }
    }
    throw lastError;
}
function parseRomanianDate(input) {
    const match = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(input);
    if (!match) {
        return null;
    }
    const [, day, month, year] = match;
    const date = new Date(Number(year), Number(month) - 1, Number(day));
    return Number.isNaN(date.getTime()) ? null : date;
}
function formatRomanianDate(date) {
    return date.toLocaleDateString('ro-RO');
}
function slugify(text) {
    return text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}
function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}
//# sourceMappingURL=index.js.map