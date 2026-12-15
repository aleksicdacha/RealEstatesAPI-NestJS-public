# Real Estate Platform — Project Context & Change Log

> **Purpose**: Living document that AI agents and developers scan at the start of every session.
> Contains the **complete project context**, architecture decisions, data model, security rules,
> infrastructure details, and a running log of every significant modification.
>
> **Rule**: Always **append** new changes to the Change Log at the bottom — never overwrite history.

---

## 1. Project Identity

| Field | Value |
|-------|-------|
| **Name** | Olymp Real Estates Platform |
| **Repo** | `aleksicdacha/RealEstatesAPI-NestJS` |
| **Type** | Turborepo monorepo (TypeScript strict) |
| **Owner** | Dalibor Aleksić (`aleksic.dacha@gmail.com`) |
| **Domain** | Real estate agency management — Nis, Serbia |

---

## 2. Architecture

```
RealEstatesAPI-NestJS/
├── apps/
│   ├── api/            → NestJS 10 REST API (:3000)
│   ├── admin-web/      → Next.js 15 + PrimeReact admin panel (:3001)
│   └── user-web/       → Next.js 15 + next-intl i18n public site (:3002)
├── packages/
│   ├── types/          → Shared TypeScript interfaces (MUST build before use)
│   ├── api-client/     → Centralized API methods (partial)
│   └── utils/          → Shared utility functions
├── seeds/              → TypeScript & SQL seed scripts
├── scripts/            → Local setup and verification scripts
├── documentation/      → Essential guides only (cleaned Apr 2026)
└── .github/
    ├── AGENTS.md       → THIS FILE — living project context
    ├── copilot-instructions.md → AI coding instructions
    └── workflows/      → GitHub Actions CI/CD
```

### Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | NestJS 10, TypeORM, PostgreSQL 16, Redis 7 |
| Frontend (admin) | Next.js 15, React 18, PrimeReact, TypeScript |
| Frontend (public) | Next.js 15, React 18, Tailwind CSS, next-intl (SR/EN) |
| Build | Turborepo, npm workspaces |
| AI | Google Gemini Pro (chatbot with fallback mode) |
| Deployment | Local development only — live deployment is prohibited |

---

## 3. Critical Rules (Must-Know)

### 3.1 Custom Repository Pattern
Repositories extend `Repository<Entity>` and inject `DataSource` in the constructor.
**Never use `@InjectRepository()`** — provide custom repository as a regular NestJS service.

```typescript
// Canonical example: apps/api/src/entities/property/property.repository.ts
@Injectable()
export class PropertyRepository extends Repository<Property> {
  constructor(private dataSource: DataSource) {
    super(Property, dataSource.createEntityManager());
  }
}
```

Register in module as a provider (not via `TypeOrmModule.forFeature()` inject):
```typescript
@Module({
  imports: [TypeOrmModule.forFeature([Property, PropertyImage])],
  providers: [PropertyService, PropertyRepository, PropertyImageRepository],
  exports: [PropertyService, PropertyRepository]
})
```

### 3.2 Public vs Admin API Security

| Field | Admin `/v1/properties` | Public `/v1/properties/public` |
|-------|----------------------|-------------------------------|
| `price` | ✅ | ✅ |
| `salePrice` | ✅ | ❌ Hidden — internal agency price |
| `address` | ✅ | ❌ Hidden — only `neighborhood` shown |
| `comment` | ✅ | ❌ Hidden — internal notes |
| `client` | ✅ Full object | ❌ Hidden — owner privacy |
| `createdAt/updatedAt` | ✅ | ❌ Hidden — admin metadata |
| Images, description, area, type, status | ✅ | ✅ |

- Service uses `transformToPublicDto()` to explicitly map only allowed fields
- `apps/user-web` **MUST NEVER** call admin endpoints — only `/v1/properties/public`
- See `documentation/SECURITY-PUBLIC-API.md` for full implementation details

### 3.3 Property Identifiers
| Identifier | Type | Usage |
|------------|------|-------|
| `id` | Auto-increment UUID PK | Internal only — **never expose in URLs or API responses** |
| `guid` | UUIDv4 string | Public identifier for URLs, API responses, frontend routing |
| `code` | Unique string (e.g. "NIS-001") | Human-readable reference for agents/admin |

### 3.4 Shared Packages
After changing any interface in `packages/types`:
```bash
cd packages/types && npm run build
```
This affects all three apps — they import from `@repo/types`.

### 3.5 Code Style
- TypeScript strict — no `any`
- `const` over `let`, never `var`
- No unnecessary comments or docstrings
- Delete unused code, don't comment it out
- Small focused functions

---

## 4. Data Model

### Property Entity
```
id              UUID PK (internal)
code            String UNIQUE (e.g. "NIS-001")
propertyType    ENUM: apartment | house | land | office | commercial-space | vacation-home | duplex | apartment-in-house
status          ENUM: active | inactive | deleted
price           Decimal (public listing price)
salePrice       Decimal (internal agency price — HIDDEN from public)
area            Float (m²)
address         String (HIDDEN from public)
neighborhood    String (district — shown publicly)
lat, lon        Float (map coordinates)
description     Text
comment         Text (internal notes — HIDDEN from public)
elevator        Boolean
additionalEquipment  JSONB array
constructionYear     Integer
bathrooms, floor     Integer
roomStructure   String (jednosoban, dvosoban, etc.)
heating         ENUM: central | gas-central | electric-central | floor | fireplace | air-conditioner | independent-on-gas | other
orientation     ENUM: North | South | East | West | NorthEast | NorthWest | SouthEast | SouthWest
contractNumber  String
cadastralParcel String
cadastralMunicipality String
youtubeUrl      String (validated)
specialOffer    Integer 1-20 (lower = higher priority on homepage)
createdAt       Timestamp
updatedAt       Timestamp
→ images[]      OneToMany PropertyImage (cascade, eager)
→ client        OneToOne Client (nullable)
```

### Client Entity
```
id              UUID PK
status          ENUM: active | inactive | deleted
name            Text (required)
address         Text
email           Text (unique if provided)
phone           Text (required)
transactionType ENUM: seller | buyer | rents | rents-out
paymentType     ENUM: cash | credit | combined
comment         Text (internal notes)
moneyAmount     Decimal
ownerJmbg       String (13 digits, validated)
ownerBirthplace Text
ownerIdCardNumber    String
ownerIdCardIssuePlace Text
→ property      OneToOne Property (onDelete: SET NULL, cascade, eager)
→ representative OneToOne Representative (cascade, eager, nullable)
```

### User Entity
```
JWT authentication, bcrypt password hashing
Roles: ADMIN, USER
```

### PropertyImage Entity
```
→ property      ManyToOne Property
order           Integer (display order)
isFavorite      Boolean (cover image)
url             String
```

### NewsletterSubscriber
```
HTML content with sanitize-html XSS protection
Allowed tags: h1-h6, p, div, span, strong, em, ul, ol, li, a, img, table
Email via Nodemailer with HTML templates
```

---

## 5. API Module Structure

Root module (`apps/api/src/app.module.ts`) configures:

- **ConfigModule**: Joi validation via `common/config/validation.schema.ts`, loads `.env.local` and `.env`
- **TypeORM**: PostgreSQL async config, auto-load entities, retry 3 attempts / 5s delay
- **I18n**: `nestjs-i18n`, fallback English, resolvers: query `lang`, Accept-Language, X-Lang header
- **Rate Limiting (Throttler)**: 4 tiers — default (200/60s), short (10/1s), medium (50/10s), long (100/60s)
- **Feature Modules**: Auth, User, Property, PropertyImage, Client, Upload, Chatbot, AgentChat, Email, Contact, NewsletterSubscriber
- **Middleware**: OptionsMiddleware on all routes

### Module Pattern
```
entities/{feature}/
  {feature}.module.ts        → TypeOrmModule.forFeature() + providers
  {feature}.service.ts       → Business logic, uses custom repository
  {feature}.controller.ts    → Routes, DTOs, guards
  {feature}.repository.ts    → Extends Repository<Entity>
  dto/                       → CreateDto, UpdateDto, FilterDto, PublicDto
  enums/                     → TypeScript enums
```

---

## 6. Frontend Details

### user-web (Public Website)
- Next.js 15 App Router with React Server Components
- **i18n**: next-intl, middleware routing `matcher: ['/', '/(sr|en)/:path*']`
- **Messages**: `messages/sr.json`, `messages/en.json`
- **API client**: `lib/api.ts` — calls ONLY `/properties/public` endpoints
- **Maps**: `@react-google-maps/api` + `@googlemaps/markerclusterer`
- **Forms**: React Hook Form + Zod validation
- **Styling**: Tailwind CSS v3 with brand colors in `tailwind.config.ts`
  - Change brand color: edit `brand` object hex values in `tailwind.config.ts`
  - Classes: `bg-brand-600`, `text-brand-700`, `hover:bg-brand-700`
- **Font**: `app/config/fonts.ts` using next/font/google (Inter)

### admin-web (Admin Panel)
- Next.js 15 + PrimeReact components (DataTable, Dialog, Toast, FileUpload)
- Full CRUD for Property, Client, User
- Image upload with cropping
- Uses admin endpoints with full data access

---

## 7. Infrastructure & Deployment Policy

- **Local development only**: this repository must never be deployed to live servers.
- Docker is used only for local PostgreSQL + Redis (`docker-compose.yml`).
- **Prohibited**: deployment workflows, SSH/rsync uploads, production Docker Compose, PM2/Nginx setup, production host configuration, or server credentials in this repository.
- GitHub Actions are limited to unit tests, E2E tests, and security scans.

---

## 8. Environment Variables

### Backend (`apps/api/.env`)
```env
DB_HOST=localhost          # 'postgres' inside Docker network
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=<secret>
DB_NAME=estates
JWT_SECRET=<min 32 chars, 64+ recommended>
JWT_EXPIRES_IN=30m
JWT_REFRESH_SECRET=<secret>
JWT_REFRESH_EXPIRES_IN=7d
GEMINI_API_KEY=<optional>  # Chatbot has fallback without it
NODE_ENV=development
PORT=3000
CORS_ORIGIN=http://localhost:3001,http://localhost:3002
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=<email>
MAIL_PASSWORD=<app-password>
```

### Frontend (`apps/user-web/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/v1
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=<key>
```

---

## 9. Development Commands

```bash
# Start everything
npm run dev                              # Turborepo parallel: API + Admin + User

# Individual apps
npm run dev:api                          # NestJS on :3000
npm run dev:admin                        # Next.js admin on :3001
npm run dev:user                         # Next.js public on :3002

# Docker (PostgreSQL + Redis)
npm run docker:up
npm run docker:down
npm run docker:logs

# Database
cd apps/api
npm run migration:generate -- src/migrations/MigrationName
npm run migration:run
npm run migration:revert
npm run seed:users

# Build
npm run build                            # Build all apps
cd packages/types && npm run build       # Rebuild shared types

# Reset database completely
docker-compose down -v && npm run docker:up
# Wait 10s, then:
npm run seed                             # Canonical seed — all entities, all enum values
```

---

## 10. File Map (What's Left After Cleanup)

```
Root:
  README.md                  → Main project documentation
  CLAUDE.md                  → AI context (loaded by Claude)
  DOCUMENTATION_INDEX.md     → Navigation to all docs
  LOCAL_DEVELOPMENT_GUIDE.md → Complete dev setup guide
  QUICK_REFERENCE.md         → Daily commands cheat sheet
  fresh-start.sh             → One-command setup script
  docker-compose.yml         → Local Docker services
  turbo.json                 → Turborepo task config

.github/:
  AGENTS.md                  → THIS FILE (living context)
  copilot-instructions.md    → AI coding instructions
  BEST_PRACTICES_IMPROVEMENTS.md → Code quality standards
  workflows/                 → GitHub Actions tests & security scans

documentation/:
  SECURITY-PUBLIC-API.md     → Public/Admin API separation (CRITICAL)
  MONOREPO_README.md         → Turborepo structure details
  CHATBOT_GUIDE.md           → Gemini AI chatbot setup & testing
  NEWSLETTER_HTML_GUIDE.md   → Newsletter HTML sanitization
  SEEDING_GUIDE.md           → Database seeding procedures
  PROJECT_SETUP.md           → Initial project setup notes

scripts/:
  setup-local-dev.sh         → Automated local dev setup
  setup-database.sh          → Database initialization
  reset-and-seed-db.sh       → Database reset + seed
  verify-system.sh           → System health checks
  verify-enum-casing.sh      → Enum value verification
  create-schema.sql          → Complete DB schema (backup)

seeds/:
  seed.ts                    → Canonical comprehensive seed (ALL entities, ALL enum values)
  create-admin.ts            → Admin user creation (used by seed:users)
```

---

## 11. Common Pitfalls

1. **TypeORM migrations**: Always `cd apps/api` first. Never use `nest generate` for migrations.
2. **Route security**: Many controllers exist but guards may not be applied — always verify `@UseGuards()`.
3. **API endpoints**: user-web must use `/properties/public`, never `/properties`.
4. **Port conflicts**: Check nothing else uses 3000, 3001, 3002, 5432, or 6379.
5. **Shared packages**: Rebuild `@repo/types` after ANY interface change.
6. **specialOffer**: Integer 1-20, lower number = higher priority on homepage.
7. **Enum casing**: Database uses lowercase kebab-case (e.g. `commercial-space`, not `CommercialSpace`).
8. **Credentials in code**: Never commit real passwords, API keys, or JMBG numbers.

---

## Change Log

> Append each modification below. Format:
> `### YYYY-MM-DD — Brief Title`
> - What changed and why
> - Files affected
> - Breaking changes or migrations needed

### 2026-04-16 — Major Documentation Cleanup

- **Removed ~107 files**: obsolete .md fix guides, empty .sql/.sh scripts, test .js files, .txt notes, backup .json files
- **Before**: 103 .md files, 9 .sql files, 32 .sh files scattered across root + documentation/ + scripts/
- **After**: 15 .md files, 3 .sql files, 9 .sh scripts — only essential, actively-used documentation remains
- **Removed directories**: `local-deployment/` (redundant with scripts/)
- **Created**: `.github/AGENTS.md` (this file) as the living project context
- **Updated**: `README.md` documentation links, `DOCUMENTATION_INDEX.md` rewritten
- All removed files recoverable via `git checkout HEAD~1 -- <filename>`

### 2026-04-16 — Comprehensive Setup & Seed Overhaul

- **Created `seeds/seed.ts`**: Single canonical seed covering ALL entities (User, Property, PropertyImage, Client, Representative, NewsletterSubscriber) and ALL enum values (8 PropertyTypes, 3 PropertyStatuses, 11 HeatingTypes, 8 Orientations, 4 TransactionTypes, 3 PaymentTypes, 3 ClientStatuses, 2 Roles). Uses `synchronize: true` for auto-table creation.
- **Rewrote `fresh-start.sh`**: Interactive Docker/manual mode selection, prerequisite checks (Node 20+, Docker/psql), auto-creates `.env` if missing, `--skip-install` flag. Replaces hardcoded `CHANGE_ME` password with `.env`-driven config.
- **Created `init.sql`**: Minimal PostgreSQL init script (`CREATE EXTENSION uuid-ossp`) — was accidentally deleted in previous cleanup but still referenced by both docker-compose files.
- **Updated `package.json`**: Single `seed` script pointing to canonical `seeds/seed.ts` (removed `seed:comprehensive`).
- **Rewrote `LOCAL_DEVELOPMENT_GUIDE.md`**: Comprehensive local start/develop guide with Docker + manual modes.
- **Rewrote `QUICK_REFERENCE.md`**: Concise daily cheat sheet — setup, commands, enums, and seed data summary.

### 2026-04-21 — Playwright E2E Test Suite (69 tests) + CI/CD Pipeline

#### E2E Test Suite
- **Created `e2e/` directory** with 69 Playwright tests across 11 files:
  - `e2e/tests/api/` — 6 API-level test files (auth, properties, clients, users, public-properties, chatbot)
  - `e2e/tests/admin-web/` — 2 UI test files (auth, properties)
  - `e2e/tests/user-web/` — 5 UI test files (homepage, property-list, property-detail, contact-form, newsletter)
  - `e2e/utils/api-helpers.ts` — shared login/helper utilities
  - `e2e/fixtures/index.ts` — Playwright fixtures (authenticated pages)
- **`playwright.config.ts`** at workspace root — 3 projects: `api`, `admin-web`, `user-web`
- **`ConfigurableThrottlerGuard`** (`apps/api/src/common/guards/configurable-throttler.guard.ts`): bypasses rate limiting when `THROTTLE_SKIP=true` in env — required for e2e tests that hit the API repeatedly
- **`.env.test`** — test environment variables (`TEST_ADMIN_EMAIL=admin`, `TEST_ADMIN_PASSWORD=admin123`)
- **Test results**: 63/69 pass (6 intentionally skipped), 55s total runtime

#### Credential Consistency Fix
- Admin seeder (`seeds/create-admin.ts`) and main seed (`seeds/seed.ts`) now create `username: 'admin'`, `email: 'admin@olymp-nekretnine.rs'`
- All e2e test files use `admin` / `admin123` consistently
- Admin-web login hint UI shows matching credentials

#### Docker Compose Seeder Service
- Added `healthcheck` to postgres service in `docker-compose.yml`
- Added `seeder` service: `restart: "no"`, depends on postgres `service_healthy`, runs `npm run seed`
- Added skip-if-seeded guard to `seeds/seed.ts` (skips if `propertyRepo.count() > 0` unless `--force`)
- Added `seed:force` npm script for forced re-seeding

#### GitHub Actions CI/CD — E2E Gate Pipeline
- **`.github/workflows/e2e.yml`** (new): standalone e2e workflow, triggers on push to `master`/`develop` and PRs
- **CI workflows**: test and E2E workflows run independently; deployment workflows are prohibited

#### CI Debugging Notes (for future reference)
- `@nestjs/cli` must be in root `devDependencies` AND installed globally in CI (`npm install -g @nestjs/cli@10`) — workspace PATH scoping prevents `nest` binary from being found via `npm run`
- **Do NOT run `npm ci` inside individual workspace folders** — it strips hoisted packages and breaks TypeScript module resolution. Only `npm ci` at workspace root.
- `CORS_ORIGIN` must include both `http://localhost:*` AND `http://127.0.0.1:*` in CI — Playwright uses `127.0.0.1` as browser Origin
- `data-source.ts` has `synchronize: true` — migrations are not needed in CI, schema is auto-created when API starts
- **Files changed**: `package.json`, `docker-compose.yml`, `seeds/seed.ts`, `seeds/create-admin.ts`, `.env.test`, `playwright.config.ts`, `e2e/**`, `.github/workflows/e2e.yml`

### 2026-12-15 — Deployment Capability Removed

- **Removed all live-server deployment context** from the repository permanently (workflow, deployment docs, production compose/env/PM2 configs, deploy scripts, server addresses).
- **Deployment policy**: this repository is local-development only. Deploying to live servers from this repository is prohibited.
