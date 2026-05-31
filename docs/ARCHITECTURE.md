# ARCHITECTURE.md — ModernERP

## Systemarkitektur

```
┌──────────────────────────────────────────────────────────────────┐
│                     Client Layer (Next.js)                       │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────────────┐  │
│  │ Auth     │ │ Pages    │ │ Komp.    │ │ State (React)      │  │
│  │ Context  │ │ (SSR/CSR)│ │ (shadcn) │ │ Context + Hooks    │  │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └─────────┬──────────┘  │
│       └────────────┴────────────┴──────────────────┘              │
│                          │ API Client (axios/fetch)               │
└──────────────────────────┼────────────────────────────────────────┘
                           │ HTTPS
┌──────────────────────────┼────────────────────────────────────────┐
│                API Gateway (Traefik / Nginx)                      │
│        Rate Limiting │ Auth │ Routing │ Load Balancing            │
└──────────────────────────┼────────────────────────────────────────┘
                           │
┌──────────────────────────┼────────────────────────────────────────┐
│                Application Layer (NestJS)                         │
│                                                                   │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌───────────┐  │
│  │ Auth    │ │ Sales   │ │ Purch.  │ │ Finance │ │ Customers  │  │
│  │ Module  │ │ Module  │ │ Module  │ │ Module  │ │ Module     │  │
│  └────┬────┘ └────┬────┘ └────┬────┘ └────┬────┘ └──────┬─────┘  │
│  ┌────┴────┐ ┌────┴────┐ ┌────┴────┐ ┌────┴────┐ ┌──────┴─────┐  │
│  │ JWT     │ │ Guards  │ │ DTOs    │ │ Services│ │ Repos      │  │
│  │ Strategy│ │(RBAC)   │ │(class-v)│ │         │ │(TypeORM)   │  │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘ └────────────┘  │
│                                                                   │
└──────────────────────────┼────────────────────────────────────────┘
                           │ TypeORM
┌──────────────────────────┼────────────────────────────────────────┐
│               Data Layer (PostgreSQL 16 + Redis 7)                │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────┐  │
│  │ ERP Database │  │ Redis Cache  │  │ MinIO / S3             │  │
│  │ 29 tabeller  │  │ Sessions     │  │ Dokumenter             │  │
│  │ Snake case   │  │ Rate limiter │  │ Faktura PDF            │  │
│  │ Multi-company│  │ Temp data    │  │ Arkiv                  │  │
│  └──────────────┘  └──────────────┘  └────────────────────────┘  │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

## Clean Architecture (lagdelt)

```
┌────────────────────────────────────┐
│          Controllers               │  ← HTTP endpoints
├────────────────────────────────────┤
│          Services                  │  ← Forretningslogik
├────────────────────────────────────┤
│          Domain Layer              │  ← Entities, Value Objects
│  Aggregates | Domain Services      │
├────────────────────────────────────┤
│          Repositories              │  ← TypeORM Repos
├────────────────────────────────────┤
│          Database                  │  ← PostgreSQL (external)
└────────────────────────────────────┘
```

## Filstruktur

```
modern-erp/
├── packages/
│   ├── shared/           # Shared types (frontend + backend)
│   │   └── src/types/    # 20+ type files
│   ├── server/           # NestJS backend
│   │   └── src/
│   │       ├── config/         # DB config, naming strategy
│   │       ├── database/
│   │       │   ├── entities/   # 29 entities
│   │       │   └── migrations/ # Seed data
│   │       └── modules/
│   │           ├── auth/       # JWT, guards, decorators
│   │           ├── customers/  # CRUD service + controller
│   │           ├── health/     # K8s probes
│   │           └── ...         # Module stubs
│   └── client/          # Next.js frontend
│       └── src/
│           ├── app/           # Pages (Next.js App Router)
│           ├── components/    # UI komponenter
│           │   ├── ui/        # shadcn/ui (19 komponenter)
│           │   ├── layout/    # Sidebar, AppLayout
│           │   └── shared/    # DataTable, PageHeader, StatusBadge
│           └── lib/           # API client, auth, utils
├── k8s/                 # Kubernetes manifests
├── docker-compose.yml   # PostgreSQL + Redis + MinIO
├── Dockerfile           # Multi-stage backend build
├── STATE.md             # Persistent project memory
├── README.md            # Projektoversigt
└── docs/
    ├── ARCHITECTURE.md  # Dette dokument
    ├── DECISIONS.md     # Vigtige beslutninger
    ├── TODO.md          # Opgaveliste
    └── TESTSTRATEGY.md  # Teststrategi
```

## API Design

```
/api/v1/
├── auth/
│   ├── POST /login     → { accessToken, refreshToken, user }
│   ├── POST /refresh   → { accessToken, refreshToken }
│   └── POST /logout
├── customers/
│   ├── GET /           → Pagineret liste
│   ├── POST /          → Opret
│   ├── GET /:id        → Detail (inkl. kontakter)
│   ├── PUT /:id        → Opdater
│   └── DELETE /:id     → Soft delete
├── vendors/             (samme mønster)
├── items/               (samme mønster)
├── sales-orders/
│   ├── GET /            → Liste
│   ├── POST /           → Opret (med lines)
│   ├── GET /:id         → Detail (inkl. lines)
│   ├── PUT /:id/status  → Statusopdatering
│   └── DELETE /:id      → Annuller
├── purchase-orders/     (samme mønster)
├── finance/
│   ├── GET /chart-of-accounts
│   ├── POST /journal-entries
│   ├── GET /trial-balance
│   └── GET /audit-log
├── inventory/
│   ├── GET /            → Lageroversigt
│   ├── GET /items/:id   → Vare på tværs af lokationer
│   └── POST /movement   → Varebevægelse
├── reports/
│   ├── GET /dashboard   → KPI-data
│   └── GET /sales       → Salgsrapport
```

## Database Relations (nøgle)

```
Company 1──N Customer
Company 1──N Vendor
Company 1──N Item
Company 1──N SalesOrder
Company 1──N PurchaseOrder
Company 1──N ChartOfAccount
Company 1──N User

Customer 1──N SalesOrder
Customer 1──N CustomerContact
Vendor 1──N PurchaseOrder
Vendor 1──N VendorContact

SalesOrder 1──N SalesOrderLine
PurchaseOrder 1──N PurchaseOrderLine

Item 1──N SalesOrderLine
Item 1──N PurchaseOrderLine
Item 1──N Inventory
Item 1──N InventoryMovement

ChartOfAccount 1──N JournalLine (debit/credit)
JournalEntry 1──N JournalLine
```
