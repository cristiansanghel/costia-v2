"use strict";
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = process.env.DATABASE_URL ?? 'postgres://costia:costia@localhost:5432/costia_test';
process.env.JWT_SECRET = process.env.JWT_SECRET ?? 'test_secret_costia_v2_12345678901234567890';
process.env.JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET ?? 'test_refresh_secret_costia_v2_1234567890';
process.env.OCR_PROVIDER = 'mock';
process.env.SCRAPER_MODE = 'disabled';
process.env.MARKET_AVERAGE_ELECTRIC = '0.85';
process.env.MARKET_AVERAGE_GAS = '0.28';
process.env.CORS_ORIGIN = 'http://localhost:5173';
process.env.PORT = '3000';
process.env.HOST = '0.0.0.0';
//# sourceMappingURL=setup.js.map