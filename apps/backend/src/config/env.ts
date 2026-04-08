import dotenv from 'dotenv';
import { cleanEnv, host, num, str } from 'envalid';
import path from 'path';

const envFile =
  process.env.NODE_ENV === 'production'
    ? '.env.production'
    : process.env.NODE_ENV === 'test'
      ? '.env.test'
      : '.env.development';

dotenv.config({
  path: path.resolve(__dirname, '../../../../', envFile)
});

export const env = cleanEnv(process.env, {
  NODE_ENV: str({ choices: ['development', 'test', 'production'] }),
  DATABASE_URL: str(),
  JWT_SECRET: str(),
  JWT_REFRESH_SECRET: str(),
  OCR_PROVIDER: str(),
  SCRAPER_MODE: str(),
  MARKET_AVERAGE_ELECTRIC: str(),
  MARKET_AVERAGE_GAS: str(),
  CORS_ORIGIN: str(),
  PORT: num({ default: 3000 }),
  HOST: host({ default: '0.0.0.0' })
});
