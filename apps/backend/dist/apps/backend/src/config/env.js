"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const envalid_1 = require("envalid");
const path_1 = __importDefault(require("path"));
const envFile = process.env.NODE_ENV === 'production'
    ? '.env.production'
    : process.env.NODE_ENV === 'test'
        ? '.env.test'
        : '.env.development';
dotenv_1.default.config({
    path: path_1.default.resolve(__dirname, '../../../../', envFile)
});
exports.env = (0, envalid_1.cleanEnv)(process.env, {
    NODE_ENV: (0, envalid_1.str)({ choices: ['development', 'test', 'production'] }),
    DATABASE_URL: (0, envalid_1.str)(),
    JWT_SECRET: (0, envalid_1.str)(),
    JWT_REFRESH_SECRET: (0, envalid_1.str)(),
    OCR_PROVIDER: (0, envalid_1.str)(),
    SCRAPER_MODE: (0, envalid_1.str)(),
    MARKET_AVERAGE_ELECTRIC: (0, envalid_1.str)(),
    MARKET_AVERAGE_GAS: (0, envalid_1.str)(),
    CORS_ORIGIN: (0, envalid_1.str)(),
    PORT: (0, envalid_1.num)({ default: 3000 }),
    HOST: (0, envalid_1.host)({ default: '0.0.0.0' })
});
//# sourceMappingURL=env.js.map