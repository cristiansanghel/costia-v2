# 🏠 COSTIA v2 — Platformă de Optimizare Energetică

> Aflați în 30 de secunde dacă plătiți prea mult pentru energie și economisiți automat.

---

## 📁 Structura Monorepo

```
costia/
├── apps/
│   ├── backend/          # Node.js + Express API
│   ├── frontend/         # React + Vite + Zustand
│   └── worker/           # Cron scheduler (price updates)
├── packages/
│   ├── types/            # @costia/types  — Zod schemas + TypeScript types
│   ├── core/             # @costia/core   — Business logic (calcule)
│   └── utils/            # @costia/utils  — AppError, helpers
├── infrastructure/
│   ├── db/schema.sql     # PostgreSQL schema complet
│   └── docker/
├── docker-compose.yml
├── .env.development
├── .env.test
└── .env.production       # Template — completați înainte de deploy
```

---

## 🚀 Pornire Rapidă

### Opțiunea 1: Docker (recomandat)

```bash
# Clonează și pornește tot stack-ul
git clone <repo>
cd costia
docker compose up
```

Aplicația va fi disponibilă la:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Health check**: http://localhost:3000/health

### Opțiunea 2: Local Development

```bash
# 1. Pornește PostgreSQL
docker compose up db -d

# 2. Instalează dependențele
npm install

# 3. Inițializează baza de date
psql postgres://costia:costia@localhost:5432/costia_dev < infrastructure/db/schema.sql

# 4. Pornește serviciile
npm run dev
```

---

## 🔌 API Endpoints

### Public (fără autentificare)

| Method | Path | Descriere |
|--------|------|-----------|
| POST | `/api/analysis/analyze` | Analizează consumul manual sau factura parsată |
| POST | `/api/leads` | Înregistrează un lead (conversie) |
| GET | `/api/pricing` | Returnează planurile disponibile |
| POST | `/api/auth/register` | Înregistrare utilizator |
| POST | `/api/auth/login` | Autentificare |
| POST | `/api/auth/refresh` | Reîmprospătare token |
| POST | `/api/auth/logout` | Deconectare |
| GET | `/health` | Health check |

### Protejate (JWT necesar)

| Method | Path | Descriere |
|--------|------|-----------|
| POST | `/api/invoices/upload` | Upload factură → OCR parsing |
| POST | `/api/invoices/upload-and-analyze` | Upload + analiză într-un singur pas |
| GET | `/api/offers` | Listare oferte filtrate |
| GET | `/api/users/me` | Date utilizator curent |
| PATCH | `/api/users/me` | Actualizare profil |

### Internal (worker)

| Method | Path | Descriere |
|--------|------|-----------|
| POST | `/internal/suppliers/update` | Declanșează actualizarea prețurilor |

---

## 🧪 Teste

```bash
# Rulează toate testele backend
npm run test -w apps/backend

# Cu coverage
npm run test -w apps/backend -- --coverage
```

---

## 📦 Pachete Interne

### `@costia/types`
- Schema Zod: `AnalyzeInputSchema`, `ParsedInvoiceElectricSchema`, `ParsedInvoiceGasSchema`, `LeadSchema`
- Tipuri: `Offer`, `AnalysisResult`, `AuthUser`, `PricingPlan`

### `@costia/core`
- `calculatePricePerKwh(totalCost, consumption)`
- `getEffectivePricePerKwh(invoice)`
- `calculateMonthlyCost(offer, consumption)`
- `computeAnnualSavings(currentPrice, bestPrice, consumption)`
- `computePercentageDifference(current, reference)`
- `isCredit(invoice)`

### `@costia/utils`
- `AppError(statusCode, code, message)`
- `retry(fn, retries, delay)`
- `parseRomanianDate(dateStr)` — parsează formatul `DD.MM.YYYY`

---

## 🗄️ Baza de Date

### Tabele principale:
- **users** — conturi utilizatori
- **suppliers** — furnizori de energie
- **offers** — oferte cu prețuri și valabilitate
- **analyses** — istoricul analizelor
- **leads** — lead-uri capturate prin funnel

---

## 🔄 Fluxul Aplicației

```
[InputPage]           → POST /api/analysis/analyze
  ↓ (manual)            sau
  ↓ (upload factură)  → POST /api/invoices/upload-and-analyze

[ResultPage]          → afișează AnalysisResult
  ↓ click CTA

[ConversionPage]      → POST /api/leads
  ↓ submit form         (name, email, phone, service_type)
  ↓
  ✅ Confirmare
```

---

## 🌍 Variabile de Mediu

| Variabilă | Descriere | Default |
|-----------|-----------|---------|
| `DATABASE_URL` | Connection string PostgreSQL | — |
| `JWT_SECRET` | Secret pentru access tokens (min 32 chars) | — |
| `JWT_REFRESH_SECRET` | Secret pentru refresh tokens | — |
| `OCR_PROVIDER` | `mock` / `aws` / `google` | `mock` |
| `SCRAPER_MODE` | `mock` / `enabled` / `disabled` | `mock` |
| `MARKET_AVERAGE_ELECTRIC` | Prețul mediu piață electric RON/kWh | `0.85` |
| `MARKET_AVERAGE_GAS` | Prețul mediu piață gaz RON/kWh | `0.28` |
| `CORS_ORIGIN` | Origin permis pentru CORS | `http://localhost:5173` |

---

## 📝 Note de Dezvoltare

- **OCR_PROVIDER=mock**: Returnează date de test (electric sau gaz în funcție de numele fișierului)
- **SCRAPER_MODE=mock**: Seedează 10 oferte reale în baza de date la startup
- Toate rutele returnează `{ success: true, data: ... }` sau `{ success: false, code: "...", message: "..." }`
- Rate limiting: 200 req / 15 min per IP
