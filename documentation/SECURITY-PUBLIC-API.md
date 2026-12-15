# Public API Security Implementation

## Overview

A separation between the admin and public API has been implemented to protect sensitive data from potential buyers browsing properties on the user-web application.

## Architecture

### 1. **Public DTO** (`PublicPropertyDto`)
Defines which data buyers can see:
- ✅ **Public data**: price, area, address, type, status, images, etc.
- ❌ **Hidden data**: `salePrice`, `comment`, `client`, `createdAt`, `updatedAt`

### 2. **Endpoints**

#### Admin Endpoints (full data)
- `GET /v1/properties` - List of all properties
- `GET /v1/properties/:guid` - Single property

#### Public Endpoints (sanitized data)
- `GET /v1/properties/public` - List of properties for buyers
- `GET /v1/properties/public/:guid` - Property details for buyers

### 3. **Implementation**

**Backend (NestJS)**:
```typescript
// Service
async findAllPublic(options: FilterPropertyDto): Promise<Pagination<PublicPropertyDto>> {
  const [items, totalItems] = await this.propertyRepository.findFilteredProperties(options);
  const publicItems = items.map(property => this.transformToPublicDto(property));
  return new Pagination<PublicPropertyDto>(publicItems, meta);
}

private transformToPublicDto(property: Property): PublicPropertyDto {
  // Explicitly returns only allowed data
  // Automatically excludes: salePrice, comment, client, timestamps
}
```

**Frontend (user-web)**:
```typescript
// Uses the /properties/public endpoint
const url = `${API_BASE_URL}/properties/public?${queryParams}`;
```

## Hidden Data

### 1. **salePrice** (Agency sale price)
- **Reason**: Internal price for the owner; it must not be visible to buyers
- **Alternative**: Only `price` (the public asking price) is shown

### 2. **comment** (Internal comments)
- **Reason**: Private notes from an agent or admin user
- **Example**: "Owner is willing to negotiate", "Urgent sale", etc.

### 3. **client** (Owner information)
- **Reason**: Protecting the owner's privacy
- **Data**: owner's name, phone, email, address
- **Alternative**: Buyers contact the agency, not the owner directly

### 4. **createdAt / updatedAt** (Metadata)
- **Reason**: Internal data for administration
- **Usage**: Tracking when a property was added/updated

## Testing

```bash
# Property list - compare admin vs public
curl "http://localhost:3000/v1/properties?limit=1" | jq '.items[0] | keys'
curl "http://localhost:3000/v1/properties/public?limit=1" | jq '.items[0] | keys'

# Single property
curl "http://localhost:3000/v1/properties/:guid" | jq 'keys'
curl "http://localhost:3000/v1/properties/public/:guid" | jq 'keys'
```

## Benefits

1. **Security by Design**: Sensitive data is hidden by default
2. **Type Safety**: TypeScript validation through DTOs
3. **Maintainability**: Clear separation of admin vs public logic
4. **Compliance**: Protection of owner privacy and internal data
5. **Developer Tools**: Buyers cannot see sensitive data even in dev tools

## Files Modified

- `apps/api/src/entities/property/dto/public-property.dto.ts` (new)
- `apps/api/src/entities/property/property.service.ts`
- `apps/api/src/entities/property/property.controller.ts`
- `apps/user-web/lib/api.ts`

## Local Development Notes

- **Backend**: PostgreSQL and Redis run through local Docker Compose; the API runs via npm
- **Frontends**: Admin-web and user-web run directly via npm with hot reload
- **Note**: Live server deployments from this repository are prohibited
