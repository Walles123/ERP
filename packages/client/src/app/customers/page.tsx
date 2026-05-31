'use client';

import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/shared/page-header';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import type { Customer } from '@/lib/types';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get<{ data: Customer[]; meta: any }>('/customers');
        setCustomers(res.data);
      } catch (err) {
        console.error('Failed to load customers', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.customerNo.toLowerCase().includes(search.toLowerCase()) ||
    (c.cvr && c.cvr.includes(search))
  );

  return (
    <AppLayout>
      <PageHeader
        title="Kunder"
        description={`${customers.length} kunder i alt`}
        onAdd={() => router.push('/customers/new')}
        onExport={() => {}}
        searchValue={search}
        onSearchChange={setSearch}
        addLabel="Ny kunde"
      />
      <DataTable
        columns={[
          { key: 'customerNo', label: 'Kundenr' },
          { key: 'name', label: 'Navn', className: 'font-medium' },
          { key: 'cvr', label: 'CVR' },
          { key: 'city', label: 'By' },
          {
            key: 'creditLimit',
            label: 'Kreditmaks',
            render: (c) => formatCurrency(c.creditLimit),
          },
          {
            key: 'blocked',
            label: 'Status',
            render: (c) => c.blocked ? <StatusBadge status="BLOCKED" /> : <StatusBadge status="ACTIVE" />,
          },
          {
            key: 'createdAt',
            label: 'Oprettet',
            render: (c) => new Date(c.createdAt).toLocaleDateString('da-DK'),
          },
        ]}
        data={filtered}
        loading={loading}
        onRowClick={(c) => router.push(`/customers/${c.id}`)}
      />
    </AppLayout>
  );
}
