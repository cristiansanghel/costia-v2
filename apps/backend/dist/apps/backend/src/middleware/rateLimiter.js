"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rateLimiter = rateLimiter;
const utils_1 = require("@costia/utils");
const WINDOW_MS = 15 * 60 * 1000;
const LIMIT = 200;
const requests = new Map();
function rateLimiter(req, _res, next) {
    const key = req.ip ?? 'unknown';
    const now = Date.now();
    const entry = requests.get(key);
    if (!entry || now - entry.start > WINDOW_MS) {
        requests.set(key, { count: 1, start: now });
        next();
        return;
    }
    if (entry.count >= LIMIT) {
        next(new utils_1.AppError(429, 'RATE_LIMIT', 'Prea multe cereri. Incearca din nou mai tarziu.'));
        return;
    }
    entry.count += 1;
    requests.set(key, entry);
    next();
}
//# sourceMappingURL=rateLimiter.js.map