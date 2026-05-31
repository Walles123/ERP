import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedInitialData1625000000000 implements MigrationInterface {
  name = 'SeedInitialData1625000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Seed permissions
    await queryRunner.query(`
      INSERT INTO permissions (id, code, name, "group", description) VALUES
        ('a0000001-0000-0000-0000-000000000001', 'customers.read', 'Læse kunder', 'Kunder', 'Adgang til at se kunder'),
        ('a0000001-0000-0000-0000-000000000002', 'customers.write', 'Oprette/redigere kunder', 'Kunder', 'Adgang til at oprette og redigere kunder'),
        ('a0000001-0000-0000-0000-000000000003', 'customers.delete', 'Slette kunder', 'Kunder', 'Adgang til at slette kunder'),
        ('a0000001-0000-0000-0000-000000000004', 'vendors.read', 'Læse leverandører', 'Leverandører', ''),
        ('a0000001-0000-0000-0000-000000000005', 'vendors.write', 'Oprette/redigere leverandører', 'Leverandører', ''),
        ('a0000001-0000-0000-0000-000000000006', 'items.read', 'Læse varer', 'Varer', ''),
        ('a0000001-0000-0000-0000-000000000007', 'items.write', 'Oprette/redigere varer', 'Varer', ''),
        ('a0000001-0000-0000-0000-000000000008', 'sales.read', 'Læse salgsordrer', 'Salg', ''),
        ('a0000001-0000-0000-0000-000000000009', 'sales.write', 'Oprette/redigere salgsordrer', 'Salg', ''),
        ('a0000001-0000-0000-0000-000000000010', 'purchase.read', 'Læse indkøbsordrer', 'Indkøb', ''),
        ('a0000001-0000-0000-0000-000000000011', 'purchase.write', 'Oprette/redigere indkøbsordrer', 'Indkøb', ''),
        ('a0000001-0000-0000-0000-000000000012', 'finance.read', 'Læse finans', 'Finans', ''),
        ('a0000001-0000-0000-0000-000000000013', 'finance.write', 'Bogføre', 'Finans', ''),
        ('a0000001-0000-0000-0000-000000000014', 'inventory.read', 'Læse lager', 'Lager', ''),
        ('a0000001-0000-0000-0000-000000000015', 'inventory.write', 'Regulere lager', 'Lager', ''),
        ('a0000001-0000-0000-0000-000000000016', 'reports.read', 'Læse rapporter', 'Rapporter', ''),
        ('a0000001-0000-0000-0000-000000000017', 'admin.access', 'Admin adgang', 'Admin', 'Fuld adgang til systemet'),
        ('a0000001-0000-0000-0000-000000000018', 'workflow.approve', 'Godkende workflows', 'Workflow', ''),
        ('a0000001-0000-0000-0000-000000000019', 'crm.read', 'Læse CRM', 'CRM', ''),
        ('a0000001-0000-0000-0000-000000000020', 'crm.write', 'Oprette/redigere CRM', 'CRM', '')
      ON CONFLICT (code) DO NOTHING;
    `);

    // Seed standard roller (med fulde permissions)
    await queryRunner.query(`
      INSERT INTO roles (id, company_id, name, description, is_system) VALUES
        ('b0000001-0000-0000-0000-000000000001', NULL, 'Administrator', 'Fuld systemadgang', true),
        ('b0000001-0000-0000-0000-000000000002', NULL, 'Regnskab', 'Finans og rapportering', true),
        ('b0000001-0000-0000-0000-000000000003', NULL, 'Salg', 'Salg og kunder', true),
        ('b0000001-0000-0000-0000-000000000004', NULL, 'Lager', 'Lagerstyring og varer', true),
        ('b0000001-0000-0000-0000-000000000005', NULL, 'Indkøb', 'Indkøb og leverandører', true),
        ('b0000001-0000-0000-0000-000000000006', NULL, 'Ledelse', 'Rapporter og overblik', true)
      ON CONFLICT (id) DO NOTHING;
    `);

    // Admin: alle permissions
    await queryRunner.query(`
      INSERT INTO role_permissions (role_id, permission_id)
      SELECT 'b0000001-0000-0000-0000-000000000001', id FROM permissions
      ON CONFLICT DO NOTHING;
    `);

    // Regnskab: finance, customers.read, vendors.read, reports
    await queryRunner.query(`
      INSERT INTO role_permissions (role_id, permission_id)
      SELECT 'b0000001-0000-0000-0000-000000000002', id FROM permissions
      WHERE code IN ('finance.read', 'finance.write', 'customers.read', 'vendors.read', 'reports.read', 'items.read')
      ON CONFLICT DO NOTHING;
    `);

    // Salg: sales, customers, items.read
    await queryRunner.query(`
      INSERT INTO role_permissions (role_id, permission_id)
      SELECT 'b0000001-0000-0000-0000-000000000003', id FROM permissions
      WHERE code IN ('sales.read', 'sales.write', 'customers.read', 'customers.write', 'items.read', 'crm.read', 'crm.write')
      ON CONFLICT DO NOTHING;
    `);

    // Lager: inventory, items
    await queryRunner.query(`
      INSERT INTO role_permissions (role_id, permission_id)
      SELECT 'b0000001-0000-0000-0000-000000000004', id FROM permissions
      WHERE code IN ('inventory.read', 'inventory.write', 'items.read', 'items.write')
      ON CONFLICT DO NOTHING;
    `);

    // Indkøb: purchase, vendors, items
    await queryRunner.query(`
      INSERT INTO role_permissions (role_id, permission_id)
      SELECT 'b0000001-0000-0000-0000-000000000005', id FROM permissions
      WHERE code IN ('purchase.read', 'purchase.write', 'vendors.read', 'vendors.write', 'items.read')
      ON CONFLICT DO NOTHING;
    `);

    // Ledelse: reports, finance.read, sales.read
    await queryRunner.query(`
      INSERT INTO role_permissions (role_id, permission_id)
      SELECT 'b0000001-0000-0000-0000-000000000006', id FROM permissions
      WHERE code IN ('reports.read', 'finance.read', 'sales.read', 'purchase.read', 'customers.read', 'vendors.read', 'inventory.read')
      ON CONFLICT DO NOTHING;
    `);

    // Seed journal entry types
    await queryRunner.query(`
      INSERT INTO journal_entry_types (id, code, name) VALUES
        ('c0000001-0000-0000-0000-000000000001', 'MANUAL', 'Manuel kladde'),
        ('c0000001-0000-0000-0000-000000000002', 'SALES_INVOICE', 'Salgsfaktura'),
        ('c0000001-0000-0000-0000-000000000003', 'SALES_PAYMENT', 'Salgsbetaling'),
        ('c0000001-0000-0000-0000-000000000004', 'PURCHASE_INVOICE', 'Købsfaktura'),
        ('c0000001-0000-0000-0000-000000000005', 'PURCHASE_PAYMENT', 'Købsbetaling'),
        ('c0000001-0000-0000-0000-000000000006', 'INVENTORY', 'Lagerbevægelse'),
        ('c0000001-0000-0000-0000-000000000007', 'BANK', 'Bankpostering'),
        ('c0000001-0000-0000-0000-000000000008', 'CLOSING', 'Årsafslutning'),
        ('c0000001-0000-0000-0000-000000000009', 'CURRENCY', 'Valutakursregulering')
      ON CONFLICT (code) DO NOTHING;
    `);

    // Seed standard kontoplan (dansk standard)
    await queryRunner.query(`
      INSERT INTO chart_of_accounts (id, company_id, account_no, name, account_type, parent_id, sort_order) VALUES
        -- Aktiver (1xxx)
        ('d0000001-0000-0000-0000-000000000001', NULL, '1000', 'Aktiver i alt', 'ASSET', NULL, 10),
        ('d0000001-0000-0000-0000-000000000002', NULL, '1100', 'Bankindestående', 'ASSET', 'd0000001-0000-0000-0000-000000000001', 20),
        ('d0000001-0000-0000-0000-000000000003', NULL, '1200', 'Debitorer', 'ASSET', 'd0000001-0000-0000-0000-000000000001', 30),
        ('d0000001-0000-0000-0000-000000000004', NULL, '1300', 'Varelager', 'ASSET', 'd0000001-0000-0000-0000-000000000001', 40),
        ('d0000001-0000-0000-0000-000000000005', NULL, '1400', 'Tilgodehavender', 'ASSET', 'd0000001-0000-0000-0000-000000000001', 50),

        -- Passiver (2xxx)
        ('d0000001-0000-0000-0000-000000000006', NULL, '2000', 'Passiver i alt', 'LIABILITY', NULL, 60),
        ('d0000001-0000-0000-0000-000000000007', NULL, '2100', 'Kreditorer', 'LIABILITY', 'd0000001-0000-0000-0000-000000000006', 70),
        ('d0000001-0000-0000-0000-000000000008', NULL, '2200', 'Moms', 'LIABILITY', 'd0000001-0000-0000-0000-000000000006', 80),
        ('d0000001-0000-0000-0000-000000000009', NULL, '2300', 'Skyldig A-skat/AM-bidrag', 'LIABILITY', 'd0000001-0000-0000-0000-000000000006', 90),

        -- Egenkapital (3xxx)
        ('d0000001-0000-0000-0000-000000000010', NULL, '3000', 'Egenkapital', 'EQUITY', NULL, 100),
        ('d0000001-0000-0000-0000-000000000011', NULL, '3100', 'Overført resultat', 'EQUITY', 'd0000001-0000-0000-0000-000000000010', 110),
        ('d0000001-0000-0000-0000-000000000012', NULL, '3200', 'Årets resultat', 'EQUITY', 'd0000001-0000-0000-0000-000000000010', 120),

        -- Omsætning (4xxx)
        ('d0000001-0000-0000-0000-000000000013', NULL, '4000', 'Omsætning i alt', 'REVENUE', NULL, 130),
        ('d0000001-0000-0000-0000-000000000014', NULL, '4100', 'Salg, DK, 25% moms', 'REVENUE', 'd0000001-0000-0000-0000-000000000013', 140),
        ('d0000001-0000-0000-0000-000000000015', NULL, '4200', 'Salg, EU', 'REVENUE', 'd0000001-0000-0000-0000-000000000013', 150),
        ('d0000001-0000-0000-0000-000000000016', NULL, '4300', 'Salg, eksport', 'REVENUE', 'd0000001-0000-0000-0000-000000000013', 160),

        -- Omkostninger (5xxx-6xxx)
        ('d0000001-0000-0000-0000-000000000017', NULL, '5000', 'Omkostninger i alt', 'EXPENSE', NULL, 170),
        ('d0000001-0000-0000-0000-000000000018', NULL, '5100', 'Vareforbrug', 'EXPENSE', 'd0000001-0000-0000-0000-000000000017', 180),
        ('d0000001-0000-0000-0000-000000000019', NULL, '5200', 'Lønninger', 'EXPENSE', 'd0000001-0000-0000-0000-000000000017', 190),
        ('d0000001-0000-0000-0000-000000000020', NULL, '5300', 'Husleje', 'EXPENSE', 'd0000001-0000-0000-0000-000000000017', 200),
        ('d0000001-0000-0000-0000-000000000021', NULL, '5400', 'Salgsomkostninger', 'EXPENSE', 'd0000001-0000-0000-0000-000000000017', 210),
        ('d0000001-0000-0000-0000-000000000022', NULL, '5500', 'Administrationsomkostninger', 'EXPENSE', 'd0000001-0000-0000-0000-000000000017', 220),
        ('d0000001-0000-0000-0000-000000000023', NULL, '5600', 'Afskrivninger', 'EXPENSE', 'd0000001-0000-0000-0000-000000000017', 230)
      ON CONFLICT (company_id, account_no) DO NOTHING;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM role_permissions`);
    await queryRunner.query(`DELETE FROM roles`);
    await queryRunner.query(`DELETE FROM permissions`);
    await queryRunner.query(`DELETE FROM journal_entry_types`);
    await queryRunner.query(`DELETE FROM chart_of_accounts`);
  }
}
