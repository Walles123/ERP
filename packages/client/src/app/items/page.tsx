'use client';

import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/shared/page-header';
import { DataTable } from '@/components/shared/data-table';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import type { Item } from '@/lib/types';

export default function ItemsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get<{ data: Item[]; meta: any }>('/items');
        setItems(res.data);
      } catch (err) {
        console.error('Failed to load items', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = items.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.itemNo.toLowerCase().includes(search.toLowerCase()) ||
    (i.ean && i.ean.includes(search))
  );

  return (
    <AppLayout>
      <PageHeader
        title="Varer"
        description={`${items.length} varer i alt`}
        onAdd={() => router.push('/items/new')}
        searchValue={search}
        onSearchChange={setSearch}
        addLabel="Ny vare"
      />
      <DataTable
        columns={[
          { key: 'itemNo', label: 'Varenr' },
          { key: 'name', label: 'Navn', className: 'font-medium' },
          { key: 'ean', label: 'EAN' },
          { key: 'unitOfMeasure', label: 'Enhed' },
          {
            key: 'costMethod',
            label: 'Kostmetode',
            render: (i) => {
              const labels: Record<string, string> = { FIFO: 'FIFO', LIFO: 'LIFO', AVERAGE: 'Gennemsnit' };
              return labels[i.costMethod] || i.costMethod;
            },
          },
          {
            key: 'unitCost',
            label: 'Kostpris',
            render: (i) => formatCurrency(i.unitCost),
          },
          {
            key: 'salesPrice',
            label: 'Salgspris',
            render: (i) => formatCurrency(i.salesPrice),
          },
        ]}
        data={filtered}
        loading={loading}
        onRowClick={(i) => router.push(`/items/${i.id}`)}
      />
    </AppLayout>
  );
}
