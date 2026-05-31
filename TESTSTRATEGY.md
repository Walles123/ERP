# Teststrategi for ModernERP

## Testniveauer

### 1. Unit Tests (Jest + ts-jest)
- **Domain services:** PricingService, TaxService, LedgerService
- **Services:** CustomersService, AuthService, SalesOrderService
- **Validering:** class-validator decorators, kontoplanregler

### 2. Integration Tests (NestJS testing + Testcontainers)
- **Repository tests:** Faktisk PostgreSQL via Testcontainers
- **API tests:** End-to-end requests mod NestJS test-server
- **Auth flow:** Login → JWT → Protected endpoints

### 3. End-to-End Tests (Supertest / Playwright)
- **Full flow:** Kundeoprettelse → Tilbud → Ordre → Levering → Faktura → Betaling
- **Finansflow:** Faktura bogført → Kontoplan opdateret → Saldobalance korrekt

### 4. Performance Tests (K6 / Artillery)
- Mål: 1000 samtidige brugere, < 200ms API response
- Fokus: SalesOrder POST, Inventory READ, JournalEntry POST

## Test coverage krav
- Domain services: 95%
- Application services: 85%
- Controllers: 80%
- Entities: N/A (TypeORM, testede via integration)
