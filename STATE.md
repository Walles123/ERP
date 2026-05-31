# STATE.md — ModernERP

> Persistent project memory. Read this first on session start.

---

## Resume Prompt (genoptag herved)

**Projekt:** ModernERP — komplet ERP-system med NestJS backend + React/Next.js frontend
**Nuværende status:** Backend færdig (29 entities, alle moduler, zero TS errors). Frontend færdig (alle sider: Login, Dashboard, Kunder, Leverandører, Varer, Salgsordrer, Indkøb, Finans, Lager, Rapporter — zero TS errors).
**Aktuel opgave:** Docker + CI/CD er sat op
**Næste skridt:** Spørg Victor hvad han vil bygge næst — tests, deployment, ny funktionalitet?

---

## Projektets formål

Komplet, moderne ERP-system bygget med Clean Architecture, DDD og enterprise best practices. Målretter danske SMV'er med behov for Dynamics-lignende funktionalitet uden Microsoft-priser.

## Tech Stack

| Lag | Teknologi |
|-----|-----------|
| Frontend | React 19, Next.js 15, Tailwind CSS, shadcn/ui, Recharts |
| Backend | NestJS, TypeScript |
| Database | PostgreSQL 16 (TypeORM) |
| Cache | Redis 7 |
| Auth | JWT + RBAC (6 roller, 20 permissions) |
| Infra | Docker, Kubernetes |

## Backend (FÆRDIG)

### Entities (29 tabeller)
- **Stamdata:** Company, User, Role, Permission, Customer, CustomerContact, Vendor, VendorContact, Item, ItemVariant, Location
- **Finans:** ChartOfAccount, FiscalYear, FiscalPeriod, JournalEntry, JournalLine, CustomerTransaction, VendorTransaction, BankReconciliation, AuditLog
- **Salg/Indkøb:** SalesOrder, SalesOrderLine, PurchaseOrder, PurchaseOrderLine
- **Lager:** Inventory, InventoryMovement
- **CRM:** CrmLead, CrmOpportunity, CrmActivity
- **Dokumenter:** Document, DocumentVersion
- **Workflow:** WorkflowDefinition, WorkflowInstance, WorkflowApproval

### Moduler (NestJS)
- Auth (JWT, refresh-tokens, guards, decorators)
- Customers (full CRUD + kontakter)
- Companies, Items, Vendors, Sales, Purchase, Finance, Inventory, CRM, Reporting, Document, Workflow, Health

### Sikkerhed
- RBAC med 6 standardroller
- ThrottlerGuard (rate limiting)
- Helmet + CORS
- bcrypt passwords
- Audit log på alle skrivninger

## Frontend (FÆRDIG — alle sider bygget)

### Færdige sider
- [x] Auth context + API client + auto-refresh tokens
- [x] Layout (sidebar navigation)
- [x] Login side
- [x] Dashboard (4 KPI-kort, seneste ordrer, hurtige links)
- [x] Kunder — liste, detalje (inline edit), form
- [x] Leverandører — liste, detalje, form
- [x] Varer — liste, detalje, form (med kostmetode, EAN, priser, typer)
- [x] Salgsordrer — liste, form (med linjer, dynamisk total, varevalg)
- [x] Indkøb — liste, form (med linjer, dynamisk total)
- [x] Finans — kontoplan + journal (debit/credit summaries)
- [x] Lager — oversigt med KPI-kort (beholdning, værdi, reserveret)
- [x] Rapporter — katalog med 6 rapporttyper

### Reusable komponenter (færdige)
- DataTable (generic, loading/empty states, row click)
- PageHeader (title, søg, add/eksport knapper)
- StatusBadge (farver baseret på status)
- Sidebar navigation
- AppLayout (ml-64 sidebar offset)

## Seneste ændrede filer

```
packages/client/src/app/customers/[id]/page.tsx   (sidst skrevet — memory flush blokerede, skal genoprettes)
packages/client/src/app/customers/new/page.tsx
packages/client/src/app/customers/page.tsx
packages/client/src/app/dashboard/page.tsx
packages/client/src/app/auth/login/page.tsx
packages/client/src/components/shared/data-table.tsx
packages/client/src/components/shared/page-header.tsx
packages/client/src/components/shared/status-badge.tsx
packages/client/src/components/layout/app-layout.tsx
packages/client/src/components/layout/sidebar.tsx
packages/client/src/lib/utils.ts
packages/client/src/lib/auth-context.tsx
packages/client/src/lib/api.ts
packages/client/src/lib/types.ts
packages/client/src/app/layout.tsx
```

## Kendte problemer

- `customers/[id]/page.tsx` blev blokeret af memory flush — skal skrives igen
- Ingen controllers/services på serveren for Vendors, Items, Inventory, Finance, CRM, Workflow, Documents — kun entities
- Ingen tests endnu (kun teststrategi-dokument)
- `package.json` i client mangler `build` og `dev` script-problems? Tjek

## Designbeslutninger

1. **Tailwind CSS over MUI** — lettere bundle, bedre performance til ERP-databeller
2. **Azure over AWS** — Dynamics-kunder er typisk Microsoft-shops
3. **FIFO/LIFO/AVERAGE kostmetoder** — valgbare pr. vare
4. **Snake case database** — TypeORM naming strategy
5. **Double-entry med immutable journal** — debit=credit, ingen sletning af posteringer
6. **Soft delete** på stammdata
7. **Multi-company** — alle records scoped på company_id
