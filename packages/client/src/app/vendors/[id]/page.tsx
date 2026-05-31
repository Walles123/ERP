'use client';

import React, { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter, useParams } from 'next/navigation';
import { api } from '@/lib/api';
import { StatusBadge } from '@/components/shared/status-badge';
import type { Vendor } from '@/lib/types';

export default function VendorDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<any>({});

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get<{ data: Vendor }>(`/vendors/${params.id}`);
        const v = res.data;
        setVendor(v);
        setForm({
          name: v.name,
          email: v.email || '',
          phone: v.phone || '',
          addressLine1: v.addressLine1,
          addressLine2: v.addressLine2 || '',
          postalCode: v.postalCode,
          city: v.city,
          countryCode: v.countryCode,
          cvr: v.cvr || '',
          paymentTermsCode: v.paymentTermsCode,
          currencyCode: v.currencyCode,
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [params.id]);

  const handleSave = async () => {
    try {
      const res = await api.put<{ data: Vendor }>(`/vendors/${params.id}`, form);
      setVendor(res.data);
      setEditing(false);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="flex h-48 items-center justify-center">Indlæser...</div>
      </AppLayout>
    );
  }

  if (!vendor) {
    return (
      <AppLayout>
        <div className="flex h-48 items-center justify-center text-gray-500">Leverandør ikke fundet</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{vendor.name}</h1>
          <p className="text-sm text-gray-500">
            {vendor.vendorNo} · {vendor.cvr && `CVR: ${vendor.cvr}`} · {vendor.city}
          </p>
        </div>
        <div className="flex gap-3">
          {editing ? (
            <>
              <Button onClick={handleSave}>Gem</Button>
              <Button variant="outline" onClick={() => setEditing(false)}>Annuller</Button>
            </>
          ) : (
            <Button onClick={() => setEditing(true)}>Rediger</Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Generel info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {editing ? (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2 md:col-span-2">
                  <Label>Navn</Label>
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>CVR</Label>
                  <Input value={form.cvr} onChange={(e) => setForm({ ...form, cvr: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Telefon</Label>
                  <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Betalingsbetingelser</Label>
                  <Input value={form.paymentTermsCode} onChange={(e) => setForm({ ...form, paymentTermsCode: e.target.value })} />
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Email</span>
                  <span>{vendor.email || '-'}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Telefon</span>
                  <span>{vendor.phone || '-'}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">CVR</span>
                  <span>{vendor.cvr || '-'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Status</span>
                  {vendor.blocked ? <StatusBadge status="BLOCKED" /> : <StatusBadge status="ACTIVE" />}
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Adresse</CardTitle>
          </CardHeader>
          <CardContent>
            {editing ? (
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label>Adresse</Label>
                  <Input value={form.addressLine1} onChange={(e) => setForm({ ...form, addressLine1: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Adresse 2</Label>
                  <Input value={form.addressLine2} onChange={(e) => setForm({ ...form, addressLine2: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Postnummer</Label>
                    <Input value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label>By</Label>
                    <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-1 text-sm">
                <p>{vendor.addressLine1}</p>
                {vendor.addressLine2 && <p>{vendor.addressLine2}</p>}
                <p>{vendor.postalCode} {vendor.city}</p>
                <p className="text-gray-500">{vendor.countryCode}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Betaling</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {editing ? (
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label>Betalingsbetingelser</Label>
                  <Input value={form.paymentTermsCode} onChange={(e) => setForm({ ...form, paymentTermsCode: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label>Valuta</Label>
                  <Input value={form.currencyCode} onChange={(e) => setForm({ ...form, currencyCode: e.target.value })} />
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between border-b pb-2">
                  <span className="text-gray-500">Betalingsbetingelser</span>
                  <span>{vendor.paymentTermsCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Valuta</span>
                  <span>{vendor.currencyCode}</span>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Kontakter</CardTitle>
          </CardHeader>
          <CardContent>
            {vendor.contacts && vendor.contacts.length > 0 ? (
              <div className="space-y-2">
                {vendor.contacts.map((contact: any) => (
                  <div key={contact.id} className="rounded-lg border p-3 text-sm">
                    <div className="font-medium">{contact.name}</div>
                    {contact.email && <div className="text-gray-500">{contact.email}</div>}
                    {contact.phone && <div className="text-gray-500">{contact.phone}</div>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">Ingen kontakter</p>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
