# Scripts Directory - Local Development

This directory contains automation scripts for local development and maintenance of the Real Estate Platform.

> **Deployment policy:** This repository is for local development only. Deploying to live servers from this repository is strictly prohibited.

## 🚀 Quick Start

### Local Development Setup

**`setup-local-dev.sh`** ⭐ - Complete local development environment setup

```bash
./scripts/setup-local-dev.sh
```

**What it does:**
- ✅ Creates `.env.development` if missing
- ✅ Cleans up existing local Docker containers
- ✅ Starts local Docker services (PostgreSQL + Redis only)
- ✅ Installs workspace dependencies
- ✅ Runs database migrations
- ✅ Seeds local database with sample data
- ✅ Displays configuration summary with local credentials

**After running**, start the apps with:

```bash
npm run dev              # All apps
# OR individually:
npm run dev:api          # API on port 3000
npm run dev:admin        # Admin Web on port 3001
npm run dev:user         # User Web on port 3002
```

**Default local admin credentials:**
- Username: `admin`
- Password: `admin123`

---

## 🗄️ Database Management

### Migrations

```bash
cd apps/api
npm run migration:generate -- src/migrations/DescriptiveName
npm run migration:run
npm run migration:revert
npx typeorm migration:show -d src/data-source.ts
```

### Seeding

```bash
npm run seed
npm run seed:force
```

The canonical seed creates sample users, properties, images, clients, representatives, and newsletter subscribers for local development.

---

## 🔧 Environment Configuration

### Local Development

`apps/api/.env` example:

```env
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=CHANGE_ME
DB_NAME=estates
JWT_SECRET=estates_jwt_secret_key_min_32_characters_long
PORT=3000
CORS_ORIGIN=http://localhost:3001,http://localhost:3002
```

Never commit real credentials or environment files.

---

## 🐳 Local Docker Architecture

`docker-compose.yml` starts only local backing services:
- PostgreSQL (port 5432)
- Redis (port 6379)

The API and frontends run locally via npm with hot reload.

---

## 🔧 Maintenance Scripts

### `verify-system.sh`
Verifies local system health and configuration.

### `verify-enum-casing.sh`
Checks local database enum values for correct lowercase casing.

### `reset-and-seed-db.sh`
Resets the local database and re-seeds sample data.

---

## ❗ Troubleshooting

### Local PostgreSQL won't start

```bash
docker compose logs postgres
docker compose down -v
docker compose up -d postgres
```

### Port already in use

```bash
sudo lsof -i :3000
sudo lsof -i :5432
sudo kill -9 <PID>
```

---

## 📖 Documentation References

- [README.md](../README.md) - Project overview
- [LOCAL_DEVELOPMENT_GUIDE.md](../LOCAL_DEVELOPMENT_GUIDE.md) - Local setup guide
- [documentation/SECURITY-PUBLIC-API.md](../documentation/SECURITY-PUBLIC-API.md) - API security patterns
- [documentation/CHATBOT_GUIDE.md](../documentation/CHATBOT_GUIDE.md) - Chatbot setup
