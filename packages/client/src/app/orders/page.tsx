'use client';

import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/shared/page-header';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import type { SalesOrder } from '@/lib/types';

export default function SalesOrdersPage() {
  const [orders, setOrders] = useState<SalesOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get<{ data: SalesOrder[]; meta: any }>('/sales-orders');
        setOrders(res.data);
      } catch (err) {
        console.error('Failed to load orders', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = orders.filter((o) =>
    o.orderNo.toLowerCase().includes(search.toLowerCase()) ||
    (o.customer?.name?.toLowerCase() || '').includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <PageHeader
        title="Salgsordrer"
        description={`${orders.length} ordrer i alt`}
        onAdd={() => router.push('/orders/new')}
        searchValue={search}
        onSearchChange={setSearch}
        addLabel="Ny ordre"
      />
      <DataTable
        columns={[
          { key: 'orderNo', label: 'Ordrenr', className: 'font-medium' },
          {
            key: 'customer',
            label: 'Kunde',
            render: (o) => o.customer?.name || o.customerId?.slice(0, 8) || '-',
          },
          {
            key: 'orderDate',
            label: 'Dato',
            render: (o) => new Date(o.orderDate).toLocaleDateString('da-DK'),
          },
          {
            key: 'status',
            label: 'Status',
            render: (o) => <StatusBadge status={o.status} />,
          },
          {
            key: 'netAmount',
            label: 'Beløb',
            render: (o) => formatCurrency(o.netAmount, o.currencyCode),
          },
        ]}
        data={filtered}
        loading={loading}
        onRowClick={(o) => router.push(`/orders/${o.id}`)}
      />
    </AppLayout>
  );
}
