# Local Development Scripts

This directory contains scripts for local development, database setup, and verification.

> **Deployment policy:** This repository is for local development only. Do not add or use scripts for deploying to live servers.

## Available Scripts

### Local Development

#### `setup-local-dev.sh`
Sets up the complete local development environment:
- Creates `.env.development` if missing
- Starts PostgreSQL and Redis with Docker
- Installs workspace dependencies
- Runs database migrations and seeds sample data

```bash
./scripts/setup-local-dev.sh
```

#### `setup-database.sh`
Creates and initializes the local PostgreSQL database and schema.

#### `reset-and-seed-db.sh`
Resets the local database schema and runs the canonical seed script.

#### `verify-system.sh`
Verifies the local development environment: Docker services, database schema, and application checks.

#### `verify-enum-casing.sh`
Checks local database enum values for correct lowercase kebab-case casing.

#### `create-schema.sql`
Complete SQL schema creation script for local database setup.

## Best Practices

1. Keep all scripts local-development focused.
2. Never add server addresses, SSH commands, deployment credentials, or production deployment logic.
3. Run verification scripts before opening a pull request.
