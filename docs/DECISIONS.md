# DECISIONS.md — ModernERP

> Vigtige arkitektur- og teknologivalg dokumenteret med begrundelse.

---

## 1. Tailwind CSS frem for Material UI (MUI)

**Dato:** 31-05-2026  
**Status:** Endelig

**Argument:**
- MUI giver tungere bundle (+40-60KB gzippet)
- ERP-systemer har tætpakkede databeller — Tailwind giver fuld kontrol over spacing/layout
- shadcn/ui + Radix UI giver accessible komponenter uden bundling
- Lettere at theme'e og customizer per kunde

**Konsekvens:** shadcn/ui installeret, 19 komponenter klar. Tailwind v4 med class-variance-authority.

---

## 2. Azure over AWS (Hosting)

**Dato:** 31-05-2026  
**Status:** Anbefaling (implementeringsvalg senere)

**Argument:**
- Dynamics ERP-kunder er typisk Microsoft-shops
- Azure AD integration til SSO (de fleste danske SMV'er har Microsoft 365)
- Azure DevOps til CI/CD
- Azure SQL Managed Instance hvis PostgreSQL ikke er strengt krav
- Alternativ: AWS EKS + RDS PostgreSQL hvis cloud-agnostisk

**Konsekvens:** Docker + K8s manifester er cloud-agnostiske. Beslutning udskydes til deploy.

---

## 3. PostgreSQL med TypeORM

**Dato:** 31-05-2026  
**Status:** Endelig

**Argument:**
- Open source, ingen licensomkostninger
- Stærk JSON/JSONB support til fleksible felter
- TypeORM giver god TS-integration med decorators
- Migration system (CreateDateColumn, UpdateDateColumn)

---

## 4. Double-entry bogføring (immutable)

**Dato:** 31-05-2026  
**Status:** Endelig

**Argument:**
- Regnskabslovgivning kræver revisionsspor
- Ingen sletning eller ændring af bogførte posteringer
- Korrektioner via modposteringer (debit/kredit swap)
- Audit log på alle finansielle transaktioner

**Konsekvens:** JournalEntry → JournalLine (debit=credit validering). Ingen UPDATE/DELETE på bogførte entries.

---

## 5. Multi-company arkitektur

**Dato:** 31-05-2026  
**Status:** Endelig

**Argument:**
- ERP-systemer betjener ofte koncerner med flere selskaber
- Hver record scoped på `company_id`
- Bruger kan have adgang til flere companies
- Selskab skiftes via UI (company switcher)

**Konsekvens:** Alle entities har `companyId`. `X-Company-Id` header i API. Roles er company-scoped.

---

## 6. FIFO/LIFO/AVERAGE kostmetoder

**Dato:** 31-05-2026  
**Status:** Endelig

**Argument:**
- Varelager kan have forskellige cost-metoder per vare
- FIFO: mest almindeligt i DK
- AVERAGE: for standardvarer med ensartet pris
- LIFO: sjældent i DK, men understøttet

**Konsekvens:** `cost_method` kolonne på Item. InventoryMovement registrerer kostpris pr. bevægelse.

---

## 7. UUID primærnøgler

**Dato:** 31-05-2026  
**Status:** Endelig

**Argument:**
- Unikke på tværs af systemer (vigtigt ved multi-company)
- Ingen sekvens-problemer ved sharding
- Kan genereres client-side (vigtigt for offline-first)
- Mere sikkert end auto-increment (kan ikke gætte IDs)

---

## 8. Soft delete på stammdata

**Dato:** 31-05-2026  
**Status:** Endelig

**Argument:**
- GDPR-krav: slettede data skal kunne gendannes
- Revisionsspor: man skal kunne se hvad der var
- Relationsintegritet: gamle ordrer skal stadig referere til kunden

**Konsekvens:** `is_deleted` boolean på alle stammdata-entities. Filter i services.

---

## 9. RBAC med 6 standardroller

**Dato:** 31-05-2026  
**Status:** Endelig

**Roller:**
- Administrator: fuld adgang
- Regnskab: finans, rapporter
- Salg: salg, kunder, CRM
- Lager: varer, lagerstyring
- Indkøb: indkøb, leverandører
- Ledelse: rapporter, overblik

**Konsekvens:** Role → Permission many-to-many. Guards på endpoint-niveau.

---

## 10. Shared types pakke (monorepo)

**Dato:** 31-05-2026  
**Status:** Endelig

**Argument:**
- Type-sikkerhed på tværs af frontend/backend
- Én kilde til sandhed for DTOs og interfaces
- Undgår duplikering

**Konsekvens:** `packages/shared/src/types/` med 20+ type-filer. Serveren har sin egen kopi i `src/shared/types/`.
