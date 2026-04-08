"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticateJWT = authenticateJWT;
exports.optionalJWT = optionalJWT;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const utils_1 = require("@costia/utils");
const env_1 = require("../config/env");
function extractBearerToken(req) {
    const value = req.headers.authorization;
    if (!value || !value.startsWith('Bearer ')) {
        return null;
    }
    return value.slice('Bearer '.length);
}
function authenticateJWT(req, _res, next) {
    const token = extractBearerToken(req);
    if (!token) {
        next(new utils_1.AppError(401, 'UNAUTHORIZED', 'Token lipsa sau invalid.'));
        return;
    }
    try {
        const payload = jsonwebtoken_1.default.verify(token, env_1.env.JWT_SECRET);
        req.user = payload;
        next();
    }
    catch {
        next(new utils_1.AppError(401, 'UNAUTHORIZED', 'Token lipsa sau invalid.'));
    }
}
function optionalJWT(req, _res, next) {
    const token = extractBearerToken(req);
    if (!token) {
        next();
        return;
    }
    try {
        const payload = jsonwebtoken_1.default.verify(token, env_1.env.JWT_SECRET);
        req.user = payload;
    }
    catch {
        req.user = undefined;
    }
    next();
}
//# sourceMappingURL=authenticate.js.map