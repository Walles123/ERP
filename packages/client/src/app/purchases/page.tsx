'use client';

import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/shared/page-header';
import { DataTable } from '@/components/shared/data-table';
import { StatusBadge } from '@/components/shared/status-badge';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import type { PurchaseOrder } from '@/lib/types';

export default function PurchasesPage() {
  const [orders, setOrders] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get<{ data: PurchaseOrder[]; meta: any }>('/purchase-orders');
        setOrders(res.data);
      } catch (err) {
        console.error('Failed to load purchase orders', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = orders.filter((o) =>
    o.orderNo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <PageHeader
        title="Indkøbsordrer"
        description={`${orders.length} indkøbsordrer i alt`}
        onAdd={() => router.push('/purchases/new')}
        searchValue={search}
        onSearchChange={setSearch}
        addLabel="Ny indkøbsordre"
      />
      <DataTable
        columns={[
          { key: 'orderNo', label: 'Ordrenr', className: 'font-medium' },
          {
            key: 'orderDate',
            label: 'Dato',
            render: (o) => new Date(o.orderDate).toLocaleDateString('da-DK'),
          },
          {
            key: 'expectedDeliveryDate',
            label: 'Forventet levering',
            render: (o) => o.expectedDeliveryDate ? new Date(o.expectedDeliveryDate).toLocaleDateString('da-DK') : '-',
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
        onRowClick={(o) => router.push(`/purchases/${o.id}`)}
      />
    </AppLayout>
  );
}
