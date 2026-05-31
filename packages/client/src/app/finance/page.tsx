'use client';

import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader } from '@/components/shared/page-header';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { DataTable } from '@/components/shared/data-table';
import type { ChartOfAccount, JournalEntry } from '@/lib/types';

export default function FinancePage() {
  const [activeTab, setActiveTab] = useState<'accounts' | 'journal'>('accounts');
  const [accounts, setAccounts] = useState<ChartOfAccount[]>([]);
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [accRes, entryRes] = await Promise.all([
          api.get<{ data: ChartOfAccount[] }>('/finance/chart-of-accounts').catch(() => ({ data: [] })),
          api.get<{ data: JournalEntry[] }>('/finance/journal-entries').catch(() => ({ data: [] })),
        ]);
        setAccounts(accRes.data || []);
        setEntries(entryRes.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const totalDebit = entries.reduce((sum, e) => sum + e.lines.reduce((s, l) => s + l.debitAmount, 0), 0);
  const totalCredit = entries.reduce((sum, e) => sum + e.lines.reduce((s, l) => s + l.creditAmount, 0), 0);

  return (
    <AppLayout>
      <PageHeader title="Finans" description="Kontoplan, journal, saldobalance" />

      <div className="mb-4 flex gap-2">
        <button
          className={`rounded-lg px-4 py-2 text-sm font-medium ${activeTab === 'accounts' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border'}`}
          onClick={() => setActiveTab('accounts')}
        >
          Kontoplan
        </button>
        <button
          className={`rounded-lg px-4 py-2 text-sm font-medium ${activeTab === 'journal' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border'}`}
          onClick={() => setActiveTab('journal')}
        >
          Journal ({entries.length})
        </button>
      </div>

      {activeTab === 'accounts' && (
        <DataTable
          columns={[
            { key: 'accountNo', label: 'Konto', className: 'font-mono' },
            { key: 'name', label: 'Navn', className: 'font-medium' },
            { key: 'accountType', label: 'Type' },
            {
              key: 'balance',
              label: 'Saldo',
              render: (a) => (
                <span className={a.balance < 0 ? 'text-red-600' : ''}>
                  {formatCurrency(a.balance)}
                </span>
              ),
            },
          ]}
          data={accounts}
          loading={loading}
        />
      )}

      {activeTab === 'journal' && (
        <>
          <div className="mb-4 grid grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm text-gray-500">Total debit</CardTitle></CardHeader>
              <CardContent><p className="text-xl font-bold">{formatCurrency(totalDebit)}</p></CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-sm text-gray-500">Total credit</CardTitle></CardHeader>
              <CardContent><p className="text-xl font-bold">{formatCurrency(totalCredit)}</p></CardContent>
            </Card>
          </div>

          <DataTable
            columns={[
              { key: 'entryNo', label: 'Bilag', className: 'font-mono' },
              {
                key: 'postingDate',
                label: 'Dato',
                render: (e) => new Date(e.postingDate).toLocaleDateString('da-DK'),
              },
              { key: 'description', label: 'Tekst' },
              { key: 'source', label: 'Kilde' },
              {
                key: 'lines',
                label: 'Linjer',
                render: (e) => `${e.lines.length} linjer`,
              },
            ]}
            data={entries}
            loading={loading}
          />
        </>
      )}
    </AppLayout>
  );
}
