# 🏠 Real Estate Platform - Monorepo

A modern real estate platform with a **NestJS API** and **Next.js** frontend applications organized as a **Turborepo monorepo**.

---

## 📁 Monorepo Structure

```
RealEstatesAPI-NestJS/
├── apps/
│   ├── api/                    # NestJS Backend API (TODO: move src/)
│   ├── admin-web/              # Admin Panel (TODO: move admin-frontend/)
│   └── user-web/               # 🆕 User-facing application ✅
├── packages/
│   ├── types/                  # ✅ Shared TypeScript types
│   ├── api-client/             # ✅ API client
│   ├── utils/                  # ✅ Utility functions
│   ├── ui/                     # TODO: Shared UI components
│   └── config/                 # TODO: Shared configurations
├── turbo.json                  # ✅ Turborepo configuration
├── pnpm-workspace.yaml         # ✅ Workspace definition
└── package.json                # ✅ Root package.json
```

---

## 🚀 Quick Start

### Installation

```bash
npm install
# or
pnpm install  # recommended
```

### Development - All Applications

```bash
npm run dev              # All applications
npm run dev:api          # API only (port 3000)
npm run dev:admin        # Admin only (port 3001)
npm run dev:user         # User Web only (port 3002)
```

### Build

```bash
npm run build            # Build everything
npm run build:user       # Build user-web only
```

---

## 📦 Applications

### 🌐 User Web - http://localhost:3002
**Public web application for users**

**Stack:**
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- React Query
- Google Maps API
- next-intl (SR/EN)

**Features:**
- 🏠 Homepage with search bar
- 🔍 Advanced property search
- 🗺️ Interactive map with markers
- 📸 Image gallery
- 📱 Fully responsive (mobile-first)
- 🌍 Multi-language (Serbian/English)
- 💾 Featured properties
- 📞 Contact form

**Inspiration:** CityExpert.rs UI/UX

---

### 🔐 Admin Web - http://localhost:3001
**Administration panel for management**

**Stack:**
- Next.js 15
- PrimeReact
- TypeScript

**Features:**
- Property management (CRUD)
- Client management
- User management
- Image upload & crop
- Analytics dashboard
- Role-based access

---

### 🚀 API - http://localhost:3000
**NestJS RESTful API**

**Stack:**
- NestJS 11
- TypeORM
- PostgreSQL
- JWT Auth
- Passport

**Endpoints:**
- `/api/auth` - Authentication
- `/api/properties` - Properties CRUD
- `/api/clients` - Clients management
- `/api/users` - User management
- `/api/uploads` - File uploads

---

## 📚 Shared Packages

### `@repo/types`
TypeScript types for the entire project

```typescript
import { Property, PropertyType, TransactionType } from '@repo/types';
```

**Exports:**
- Property, Client, User interfaces
- Enums (PropertyType, PropertyStatus, etc.)
- API response types
- Pagination types

---

### `@repo/api-client`
Centralized type-safe API client

```typescript
import { apiClient } from '@repo/api-client';

const properties = await apiClient.getProperties({
  type: ['APARTMENT'],
  minPrice: 50000,
  maxPrice: 150000
});
```

**Features:**
- Axios with interceptors
- Auto JWT token handling
- Type-safe calls
- Error handling

---

### `@repo/utils`
Utility functions

```typescript
import { formatPrice, getPropertyTypeLabel } from '@repo/utils';

formatPrice(120000) // "120.000 €"
getPropertyTypeLabel('APARTMENT', 'sr') // "Stan"
```

**Functions:**
- `formatPrice()` - Format price
- `formatArea()` - Format area
- `formatDate()` - Format date
- `getPropertyTypeLabel()` - Translate property types
- `generatePropertySlug()` - URL slugs
- `calculateMortgage()` - Mortgage calculation
- `debounce()` - Debounce helper
- `cn()` - ClassName utility

---

## 🛠️ Development

### Adding Packages

```bash
# For an application
pnpm add axios --filter user-web

# For a workspace package
pnpm add react --filter @repo/ui

# Root dependency
pnpm add -w turbo
```

### Using Workspace Packages

```typescript
// In apps/user-web
import { Property } from '@repo/types';
import { formatPrice } from '@repo/utils';
import { apiClient } from '@repo/api-client';

const property: Property = await apiClient.getProperty(1);
const price = formatPrice(property.price);
```

### Creating a Component

```bash
# In user-web
touch apps/user-web/components/PropertyCard.tsx
```

---

## 🌍 Environment Variables

### User Web (`.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
```

### Admin Web
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### API
```env
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=password
DATABASE_NAME=realestate
JWT_SECRET=your_jwt_secret
SMTP_HOST=smtp.gmail.com
SMTP_USER=your_email
SMTP_PASSWORD=your_password
```

---

## 📝 Roadmap

### Phase 1: Monorepo Setup ✅
- [x] Turborepo configuration
- [x] Workspace packages (types, api-client, utils)
- [x] User-web Next.js app
- [x] Multi-language support

### Phase 2: User Frontend (In Progress)
- [ ] Property listing page
- [ ] Property details page
- [ ] Google Maps integration
- [ ] Advanced filters
- [ ] Contact form
- [ ] Responsive navigation
- [ ] Footer
- [ ] SEO optimization

### Phase 3: Integration
- [ ] API integration
- [ ] Image optimization
- [ ] Performance tuning
- [ ] Error boundaries
- [ ] Loading states

### Phase 4: Refactoring
- [ ] Move `src/` → `apps/api/`
- [ ] Move `admin-frontend/` → `apps/admin-web/`
- [ ] Create `@repo/ui` package
- [ ] Docker Compose update
- [ ] CI/CD pipeline

---

## 🎯 Getting Started

### 1. Build Packages
```bash
cd packages/types && npm run build
cd ../api-client && npm run build
cd ../utils && npm run build
```

### 2. Start User Web
```bash
cd apps/user-web
npm install
npm run dev
```

### 3. Open Browser
http://localhost:3002/sr

---

## 🔗 Links

- **User Web:** http://localhost:3002
- **Admin Web:** http://localhost:3001
- **API:** http://localhost:3000
- **API Docs:** http://localhost:3000/api-docs

---

## 📚 Tech Stack Summary

| Layer | Technologies |
|-------|-------------|
| **Frontend** | Next.js 15, React 19, TypeScript |
| **Styling** | Tailwind CSS 4, Radix UI |
| **State** | React Query, Context API |
| **Backend** | NestJS 11, TypeORM |
| **Database** | PostgreSQL |
| **Auth** | JWT, Passport |
| **Monorepo** | Turborepo |
| **Maps** | Google Maps API |
| **i18n** | next-intl |

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open Pull Request

---

## 📄 License

Private - All Rights Reserved

---

# Legacy Documentation (Old README)

<details>
<summary>Click to expand original README content...</summary>
