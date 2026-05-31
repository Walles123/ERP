'use client';

import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { PageHeader } from '@/components/shared/page-header';
import { DataTable } from '@/components/shared/data-table';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';
import type { Vendor } from '@/lib/types';

export default function VendorsPage() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get<{ data: Vendor[]; meta: any }>('/vendors');
        setVendors(res.data);
      } catch (err) {
        console.error('Failed to load vendors', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = vendors.filter((v) =>
    v.name.toLowerCase().includes(search.toLowerCase()) ||
    v.vendorNo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <PageHeader
        title="Leverandører"
        description={`${vendors.length} leverandører i alt`}
        onAdd={() => router.push('/vendors/new')}
        searchValue={search}
        onSearchChange={setSearch}
        addLabel="Ny leverandør"
      />
      <DataTable
        columns={[
          { key: 'vendorNo', label: 'Lev.nr' },
          { key: 'name', label: 'Navn', className: 'font-medium' },
          { key: 'cvr', label: 'CVR' },
          { key: 'city', label: 'By' },
          { key: 'phone', label: 'Telefon' },
          { key: 'email', label: 'Email' },
          {
            key: 'createdAt',
            label: 'Oprettet',
            render: (v) => new Date(v.createdAt).toLocaleDateString('da-DK'),
          },
        ]}
        data={filtered}
        loading={loading}
        onRowClick={(v) => router.push(`/vendors/${v.id}`)}
      />
    </AppLayout>
  );
}
