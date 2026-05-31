'use client';

import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/shared/page-header';
import { DataTable } from '@/components/shared/data-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import type { Inventory } from '@/lib/types';

export default function InventoryPage() {
  const [inventory, setInventory] = useState<Inventory[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get<{ data: Inventory[] }>('/inventory').catch(() => ({ data: [] }));
        setInventory(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const totalQty = inventory.reduce((s, i) => s + i.quantity, 0);
  const totalValue = inventory.reduce((s, i) => s + i.quantity * i.unitCost, 0);

  return (
    <AppLayout>
      <PageHeader
        title="Lager"
        description={`${inventory.length} varelinjer på lager`}
        searchValue={search}
        onSearchChange={setSearch}
      />

      <div className="mb-4 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-gray-500">Antal varer</CardTitle></CardHeader>
          <CardContent><p className="text-xl font-bold">{inventory.length}</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-gray-500">Samlet antal</CardTitle></CardHeader>
          <CardContent><p className="text-xl font-bold">{totalQty.toLocaleString('da-DK')}</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-gray-500">Lager værdi</CardTitle></CardHeader>
          <CardContent><p className="text-xl font-bold">{formatCurrency(totalValue)}</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-gray-500">Reserveret</CardTitle></CardHeader>
          <CardContent><p className="text-xl font-bold">
            {inventory.reduce((s, i) => s + i.reservedQuantity, 0).toLocaleString('da-DK')}
          </p></CardContent>
        </Card>
      </div>

      <DataTable
        columns={[
          { key: 'itemId', label: 'Vare ID', render: (i) => i.itemId.slice(0, 8) + '...', className: 'font-mono' },
          { key: 'locationId', label: 'Lokation', render: (l) => l.locationId?.slice(0, 8) + '...' || 'Hovedlager', className: 'font-mono' },
          { key: 'quantity', label: 'Beholdning' },
          { key: 'reservedQuantity', label: 'Reserveret' },
          {
            key: 'availableQuantity',
            label: 'Tilgængelig',
            render: (i) => (
              <span className={i.availableQuantity < 0 ? 'text-red-600 font-medium' : ''}>
                {i.availableQuantity}
              </span>
            ),
          },
          {
            key: 'unitCost',
            label: 'Kostpris',
            render: (i) => formatCurrency(i.unitCost),
          },
          {
            key: 'value',
            label: 'Værdi',
            render: (i) => formatCurrency(i.quantity * i.unitCost),
          },
        ]}
        data={inventory.filter((i) =>
          i.itemId.toLowerCase().includes(search.toLowerCase())
        )}
        loading={loading}
      />
    </AppLayout>
  );
}
