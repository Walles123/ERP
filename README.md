# ModernERP

Et komplet, moderne ERP-system bygget med Clean Architecture, DDD og enterprise best practices.

## 🏗️ Arkitektur

```
┌──────────────────────────────────────────────────────────────┐
│                    Client (React/Next.js)                     │
├──────────────────────────────────────────────────────────────┤
│                    API Gateway (Traefik/Nginx)                │
├──────────────────────────────────────────────────────────────┤
│                    NestJS Services                            │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐    │
│  │Auth  │ │Sales │ │Purch │ │Finan │ │CRM   │ │Workfl│    │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘    │
├──────────────────────────────────────────────────────────────┤
│                    Domain Layer (DDD)                         │
│     Aggregates │ Entities │ Value Objects │ Domain Services  │
├──────────────────────────────────────────────────────────────┤
│                    PostgreSQL + Redis + MinIO/S3              │
└──────────────────────────────────────────────────────────────┘
```

## 🚀 Tech Stack

| Lag | Teknologi |
|-----|-----------|
| Frontend | React, Next.js, TypeScript, Tailwind CSS |
| Backend | NestJS, TypeScript |
| Database | PostgreSQL 16 |
| Cache | Redis 7 |
| Dokumenter | MinIO / S3 |
| Auth | JWT, OAuth2 (Microsoft/Google) |
| Hosting | Docker, Kubernetes, Azure/AWS |

## 📦 Moduler

- **Auth** — JWT, OAuth2, RBAC (Role Based Access Control)
- **Stamdata** — Kunder, Leverandører, Varer, Lokationer
- **Finans** — Kontoplan, Double-entry bogføring (immutable), Bankafstemning, Moms, Årsafslutning
- **Debitor/Salg** — Tilbud → Ordre → Levering → Faktura → Rykker
- **Kreditor/Indkøb** — Indkøbsforslag → Ordre → Varemodtagelse → Faktura → Betaling
- **Lager** — FIFO/LIFO/AVG kostpris, Serienumre, Batchnumre, Optælling
- **CRM** — Leads, Muligheder, Kontakter, Aktiviteter, Pipeline
- **Workflow** — Godkendelsesflows (beløb, kredit, priser)
- **Rapportering** — Dashboard, KPI'er, Excel/PDF/CSV eksport
- **Dokumenthåndtering** — PDF-generering, versionering, S3-lagring

## 🗄️ Database (PostgreSQL)

29 tabeller med fulde relationer, indekser og referentiel integritet.

**Kernekoncepter:**
- Multi-company (alle records scoped på `company_id`)
- Double-entry bogføring (debit = credit, immutable journal entries)
- Soft delete på stammdata
- Audit log på alle transaktioner
- Snake case naming strategy
- UUID primærnøgler

## 🔐 Sikkerhed

- JWT access tokens (8h) + refresh tokens (7d)
- Role Based Access Control med 6 standardroller
- Rate limiting (ThrottlerGuard)
- Helmet security headers
- CORS konfigurerbar
- Krypterede passwords (bcrypt)

## 🐳 Kør lokalt

```bash
# Start database, cache og filstorage
docker compose up -d postgres redis minio

# Installer dependencies
npm install

# Start server i dev-mode
npm run dev:server

# API docs på http://localhost:4000/api/docs
```

## ☸️ Deploy til Kubernetes

```bash
kubectl apply -f k8s/config.yaml
kubectl apply -f k8s/api-deployment.yaml
kubectl apply -f k8s/ingress.yaml
```

## 📋 Implementeringsplan

| Fase | Indhold | Status |
|------|---------|--------|
| 1 | Auth, brugere, roller, stamdata | ✅ Backend |
| 2 | Finans (kontoplan, journal, immutability) | ✅ Backend |
| 3 | Debitor/Salg (tilbud, ordre, faktura, rykker) | ✅ Backend |
| 4 | Kreditor/Indkøb (ordre, modtagelse, faktura) | ✅ Backend |
| 5 | Lager (beholdning, bevægelser, kostpris) | ✅ Backend |
| 6 | CRM, Dokumenter, Workflow | ✅ Backend |
| 7 | Rapportering og Dashboard | ✅ Backend |
| 8 | Frontend (React/Next.js) | ⏳ Næste |

## 👥 Standardroller

| Rolle | Adgang |
|-------|--------|
| Administrator | Fuld adgang |
| Regnskab | Finans, rapporter |
| Salg | Salg, kunder, CRM |
| Lager | Varer, lagerstyring |
| Indkøb | Indkøb, leverandører |
| Ledelse | Rapporter, overblik |

## 📄 API

REST API på `/api/v1` med OpenAPI 3.0 dokumentation:

- `GET /api/v1/customers` — Pagineret kundeliste
- `POST /api/v1/customers` — Opret kunde
- `GET /api/v1/customers/:id` — Kunde med kontakter
- `PUT /api/v1/customers/:id` — Rediger kunde
- `DELETE /api/v1/customers/:id` — Soft delete
- `POST /api/v1/auth/login` — Login
- `POST /api/v1/auth/refresh` — Refresh token

Swagger UI: `http://localhost:4000/api/docs`
